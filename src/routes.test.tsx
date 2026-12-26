import { createRoutesFromElements, type RouteObject } from "react-router";
import { vi } from "vitest";
import i18n from "@/i18n";
import AppRoutes from "@/routes";
import { PAGES, REDIRECTS } from "../e2e/pages/pages";

const NAMESPACES = Object.keys(
  import.meta.glob("/src/**/locales/en/*.json")
).map((path) => path.replace(/^.*\/(.+)\.json$/, "$1"));

const flatten = (routes: RouteObject[]): RouteObject[] =>
  routes.flatMap((route) => [route, ...flatten(route.children ?? [])]);

// Chemins complets des routes qui affichent quelque chose, sans les layouts.
const leafPaths = (routes: RouteObject[], parent = ""): string[] =>
  routes.flatMap(({ path = "", children }) => {
    const full = `${parent}/${path}`.replace(/\/+/g, "/");
    return children
      ? leafPaths(children, full)
      : [full.replace(/(.)\/$/, "$1")];
  });

describe("AppRoutes", () => {
  // Une page oubliée n'aurait ni contrôle de largeur, ni d'accessibilité.
  it("should list every page in the browser tour", () => {
    const visited = [...PAGES.map(({ route }) => route), ...REDIRECTS];

    expect(leafPaths(createRoutesFromElements(AppRoutes)).sort()).toEqual(
      visited.sort()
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
