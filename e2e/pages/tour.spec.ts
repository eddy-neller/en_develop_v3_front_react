import type { Page } from "@playwright/test";
import { STORAGE_STATE } from "../support/env";
import { expect, test as base } from "../support/fixtures";
import {
  checkAccessibility,
  checkEmptyForm,
  checkHeadings,
  checkOverflow,
  checkTranslations,
  currentCrumb,
  followLink,
  waitForContent,
} from "./checks";
import { readTourIds, type TourIds } from "./ids";
import { PAGES, type TourPage, type Viewer } from "./pages";

// Visite de toutes les pages (`npm run e2e:pages`). Elle ne modifie rien : les
// requêtes d'écriture reçoivent une réponse simulée et n'atteignent pas le back.

const WIDTHS = [320, 375, 768, 1280];
const VIEWERS: readonly Viewer[] = ["guest", "member", "moderator"];

const test = base.extend<object, { ids: TourIds }>({
  ids: [
    async ({ playwright }, provide, workerInfo) => {
      const request = await playwright.request.newContext({
        baseURL: workerInfo.project.use.baseURL,
      });
      await provide(await readTourIds(request));
      await request.dispose();
    },
    { scope: "worker" },
  ],
});

const addressOf = ({ route, to = route }: TourPage, ids: TourIds) => {
  const missing = [...to.matchAll(/\{(\w+)\}/g)].find(([, name]) => !ids[name]);
  test.skip(!!missing, `aucune donnée pour ${missing?.[0]}`);
  return to.replace(/\{(\w+)\}/g, (_, name: string) => ids[name] ?? "");
};

// Ce qui se passe en coulisses pendant la visite.
const listen = async (page: Page) => {
  const errors: string[] = [];
  const writes: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // Les réponses en échec sont relevées plus bas, avec leur adresse.
    if (
      message.type() === "error" &&
      !message.text().startsWith("Failed to load resource")
    ) {
      errors.push(message.text().split("\n")[0].slice(0, 200));
    }
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      const { pathname } = new URL(response.url());
      errors.push(`${response.status()} sur ${pathname}`);
    }
  });
  await page.route("**/api/**", (route) => {
    const method = route.request().method();
    if (method === "GET") return route.continue();
    writes.push(`${method} ${new URL(route.request().url()).pathname}`);
    return route.fulfill({ status: 204 });
  });
  return { errors, writes };
};

for (const viewer of VIEWERS) {
  test.describe(viewer, () => {
    if (viewer !== "guest") {
      test.use({ storageState: STORAGE_STATE[viewer] });
    }

    for (const tourPage of PAGES) {
      if (!(tourPage.viewers ?? ["guest"]).includes(viewer)) continue;

      test(`${tourPage.route} should hold up`, async ({ page, ids }, info) => {
        const address = addressOf(tourPage, ids);
        const defects: string[] = [];
        // `annotations` : lues par le tableau de `reporter.ts`.
        const report = (check: string, found: readonly string[]) => {
          for (const description of new Set(found)) {
            info.annotations.push({ type: check, description });
            defects.push(`${check} : ${description}`);
          }
        };
        const { errors, writes } = await listen(page);

        // Le français a les libellés les plus longs.
        await page.addInitScript(() => {
          localStorage.setItem("i18nextLng", "fr");
          localStorage.removeItem("theme");
        });
        await page.emulateMedia({
          colorScheme: "light",
          reducedMotion: "reduce",
        });

        // Toujours depuis une autre page.
        await page.goto(tourPage.route === "/about" ? "/contact" : "/about");
        await expect(currentCrumb(page)).toBeVisible();
        const previousTitle = await page.title();
        const previousCrumb = await currentCrumb(page).innerText();
        // Sans transition, axe lit les couleurs finales.
        await page.addStyleTag({
          content:
            "*, ::before, ::after { transition: none !important; animation: none !important; }",
        });

        await followLink(page, address, tourPage.state);
        await expect(page).toHaveURL(address);
        try {
          await expect(page).not.toHaveTitle(previousTitle);
        } catch {
          report("titre", ["celui de la page précédente reste affiché"]);
        }
        await waitForContent(page);
        await expect(page, "la page ne doit pas rediriger").toHaveURL(address);

        if (tourPage.route !== "/") {
          try {
            await expect(currentCrumb(page)).not.toHaveText(previousCrumb);
            await expect(currentCrumb(page)).toBeVisible();
          } catch {
            report("fil d'Ariane", ["absent, ou resté sur la page précédente"]);
          }
        }
        report("titre", await checkHeadings(page));
        report("textes", await checkTranslations(page, "fr"));

        for (const width of WIDTHS) {
          const found = await checkOverflow(page, width);
          report("largeur", found);
          if (found.length > 0) {
            await info.attach(`${width}px`, {
              body: await page.screenshot(),
              contentType: "image/png",
            });
          }
        }
        report("accessibilité", await checkAccessibility(page, "clair"));

        await page.getByRole("button", { name: "Passer en anglais" }).click();
        await expect(page.locator("html")).toHaveAttribute("lang", "en");
        await waitForContent(page);
        report("textes", await checkTranslations(page, "en"));

        await page.getByRole("button", { name: "Switch to dark mode" }).click();
        report("accessibilité", await checkAccessibility(page, "sombre"));

        report("formulaire", await checkEmptyForm(page, writes));
        report("erreurs", errors);

        expect(defects).toEqual([]);
      });
    }
  });
}
