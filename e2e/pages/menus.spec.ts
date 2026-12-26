import type { Locator, Page } from "@playwright/test";
import { STORAGE_STATE } from "../support/env";
import { expect, test } from "../support/fixtures";

// Les menus de l'en-tête au clavier : Entrée ouvre, le focus arrive sur
// l'élément prévu, Échap ferme et rend le focus au bouton.
const expectKeyboardMenu = async (
  page: Page,
  trigger: Locator,
  firstStop: Locator
) => {
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(firstStop).toBeVisible();
  // Un panneau peut prendre le focus lui-même : le premier élément est alors le suivant.
  // Sur tout autre élément (« Logout »…), le menu s'ouvre au mauvais endroit.
  if (
    await firstStop.evaluate(
      (el) =>
        el !== document.activeElement && !!document.activeElement?.contains(el)
    )
  ) {
    await page.keyboard.press("Tab");
  }
  await expect(firstStop).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(firstStop).toBeHidden();
  await expect(trigger).toBeFocused();
};

const SIZES = [
  { name: "desktop", width: 1280 },
  { name: "phone", width: 375 },
];

for (const { name, width } of SIZES) {
  test.describe(`menus on a ${name}`, () => {
    test.use({ viewport: { width, height: 800 } });

    test("the sign-in menu should work with the keyboard", async ({
      page,
      header,
    }) => {
      await page.goto("/about");
      await expectKeyboardMenu(
        page,
        header.guestMenu,
        page.locator("#authPanel").getByRole("link").first()
      );
    });

    test("the site menu should work with the keyboard", async ({ page }) => {
      await page.goto("/about");
      const onPhone = width < 1280;
      await expectKeyboardMenu(
        page,
        page.getByRole("button", {
          name: onPhone ? "Open the menu" : "Modules",
        }),
        onPhone
          ? page.getByRole("dialog").getByRole("button", { name: "Close" })
          : page.getByRole("menuitem").first()
      );
    });

    test.describe("signed in", () => {
      test.use({ storageState: STORAGE_STATE.member });

      test("the user menu should work with the keyboard", async ({
        page,
        header,
      }) => {
        await page.goto("/about");
        await expectKeyboardMenu(
          page,
          header.userMenu,
          page
            .getByRole("menu", { name: "User menu" })
            .getByRole("link")
            .first()
        );
      });
    });
  });
}
