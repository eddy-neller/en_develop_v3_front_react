import { isValidElement } from "react";
import { createRoutesFromElements, type RouteObject } from "react-router";
import { vi } from "vitest";
import i18n from "@/i18n";
import AppRoutes from "@/routes";
import RequireAuthOutlet from "@/features/Auth/components/RequireAuthOutlet";
import { MEMBER_ROUTES, PAGES, REDIRECTS } from "../e2e/pages/pages";

const NAMESPACES = Object.keys(
  import.meta.glob("/src/**/locales/en/*.json")
).map((path) => path.replace(/^.*\/(.+)\.json$/, "$1"));

const flatten = (routes: RouteObject[]): RouteObject[] =>
  routes.flatMap((route) => [route, ...flatten(route.children ?? [])]);

interface Leaf {
  path: string;
  // Où sa garde renvoie un visiteur, si elle en a une.
  guestFallback?: string;
}

const readGuestFallback = ({ element }: RouteObject): string | undefined =>
  isValidElement<{ fallbackPath: string }>(element) &&
  element.type === RequireAuthOutlet
    ? element.props.fallbackPath
    : undefined;

// Les routes qui affichent quelque chose, avec leur chemin complet, sans les
// layouts. Une garde vaut pour toutes les routes placées dessous.
const leaves = (routes: RouteObject[], parent?: Leaf): Leaf[] =>
  routes.flatMap((route) => {
    const path = `${parent?.path ?? ""}/${route.path ?? ""}`.replace(
      /\/+/g,
      "/"
    );
    const guestFallback = readGuestFallback(route) ?? parent?.guestFallback;
    return route.children
      ? leaves(route.children, { path, guestFallback })
      : [{ path: path.replace(/(.)\/$/, "$1"), guestFallback }];
  });

describe("AppRoutes", () => {
  // Une page oubliée n'aurait ni contrôle de largeur, ni d'accessibilité.
  it("should list every page in the browser tour", () => {
    const visited = [...PAGES.map(({ route }) => route), ...REDIRECTS];

    expect(
      leaves(createRoutesFromElements(AppRoutes))
        .map(({ path }) => path)
        .sort()
    ).toEqual(visited.sort());
  });

  // `renderPage` neutralise la garde : une page sortie de `RequireAuthOutlet`
  // ne ferait échouer aucun test de page.
  it("should send guests to the login page from the member pages only", () => {
    const guarded = leaves(createRoutesFromElements(AppRoutes)).filter(
      ({ path, guestFallback }) => guestFallback && !REDIRECTS.includes(path)
    );

    expect(guarded.map(({ path }) => path).sort()).toEqual(
      [...MEMBER_ROUTES].sort()
    );
    expect(new Set(guarded.map((leaf) => leaf.guestFallback))).toEqual(
      new Set(["/login"])
    );
  });

  // Une page sans traductions déclarées marcherait, mais les attendrait après
  // son code.
  it("should load every page together with existing translations", async () => {
    const loadNamespaces = vi.spyOn(i18n, "loadNamespaces");
    const pages = flatten(createRoutesFromElements(AppRoutes)).flatMap(
      ({ lazy }) => (typeof lazy === "function" ? [lazy] : [])
    );
    expect(pages.length).toBeGreaterThan(0);

    await Promise.all(pages.map((load) => load()));

    const declared = loadNamespaces.mock.calls.map(([namespaces]) =>
      [namespaces].flat()
    );
    expect(declared).toHaveLength(pages.length);
    expect(declared).not.toContainEqual([]);
    expect(NAMESPACES).toEqual(expect.arrayContaining(declared.flat()));
  });
});
