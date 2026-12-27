import type { Page } from "@playwright/test";
import { STORAGE_STATE } from "../support/env";
import { AUTH_KEY, expect, test } from "../support/fixtures";

// Quitter un formulaire commencé (`useUnsavedChanges`), dans un vrai navigateur :
// jsdom ne connaît ni le retour, ni le message du navigateur au rechargement.
const question = (page: Page) =>
  page.getByRole("alertdialog", { name: "Leave this page?" });
const body = (page: Page) =>
  page.getByRole("main").getByLabel("Message", { exact: true });

const startMessage = async (page: Page) => {
  await page.goto("/user/mailbox");
  await page
    .getByRole("main")
    .locator('a[href="/user/mailbox/add"]')
    .first()
    .click();
  await body(page).fill("Hello from the tests");
};

test.describe("leaving a started message", () => {
  test.use({ storageState: STORAGE_STATE.member });

  test("should ask on a link, then stay with the text", async ({ page }) => {
    await startMessage(page);

    await page.getByRole("banner").getByRole("link", { name: "Shop" }).click();
    await question(page).getByRole("button", { name: "Cancel" }).click();

    await expect(question(page)).toBeHidden();
    await expect(page).toHaveURL(/\/user\/mailbox\/add$/);
    await expect(body(page)).toHaveValue("Hello from the tests");
  });

  test("should ask on the back button, then leave", async ({ page }) => {
    await startMessage(page);

    await page.evaluate(() => history.back());
    await expect(question(page)).toBeVisible();
    await expect(page).toHaveURL(/\/user\/mailbox\/add$/);

    await question(page)
      .getByRole("button", { name: "Leave the page" })
      .click();
    await expect(page).toHaveURL(/\/user\/mailbox$/);
  });

  test("should let the browser ask on a reload", async ({ page }) => {
    await startMessage(page);
    const asked: string[] = [];
    page.on("dialog", (dialog) => {
      asked.push(dialog.type());
      void dialog.accept();
    });

    await page.reload();

    expect(asked).toEqual(["beforeunload"]);
    await expect(body(page)).toHaveValue("");
    await page.reload();
    expect(asked).toHaveLength(1);
  });

  test("should not hold a session that ends", async ({ page }) => {
    await startMessage(page);

    // Déconnexion dans un autre onglet.
    await page.evaluate((key) => {
      localStorage.removeItem(key);
      window.dispatchEvent(new StorageEvent("storage", { key }));
    }, AUTH_KEY);

    await expect(page).toHaveURL(/\/login$/);
    await expect(question(page)).toBeHidden();
  });

  test("should not ask once the message is sent", async ({ page }) => {
    // Envoi accepté sans atteindre l'API : rien n'est écrit en base.
    await page.route("**/api/community/**", (route) =>
      route.request().method() === "POST"
        ? route.fulfill({ status: 201, json: {} })
        : route.fallback()
    );
    await startMessage(page);
    const main = page.getByRole("main");
    await main.getByRole("searchbox").fill("a");
    await main.locator("fieldset ul button:enabled").first().click();
    await main.getByLabel("Subject").fill("Tests");

    await main.getByRole("button", { name: "Send the message" }).click();

    await expect(page).toHaveURL(/\/user\/mailbox$/);
    await expect(question(page)).toBeHidden();
  });
});
