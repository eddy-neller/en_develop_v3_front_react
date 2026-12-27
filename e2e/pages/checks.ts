import { globSync, readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";
import type { NodeResult } from "axe-core";
import { isRecord } from "@/lib/utils/typeGuards";

// Chaque contrôle rend la liste des défauts trouvés, vide si tout va bien : une
// page est visitée jusqu'au bout, même après un premier défaut.

// Va à une page sans recharger le site, comme un lien : ce que la page
// précédente laisse derrière elle (fil d'Ariane, titre) se voit alors.
export const followLink = (
  page: Page,
  to: string,
  state?: Record<string, string>
) =>
  page.evaluate(
    ([url, usr]) => {
      const entry = { usr, key: "visite", idx: 1 };
      history.pushState(entry, "", url);
      dispatchEvent(new PopStateEvent("popstate", { state: entry }));
    },
    [to, state ?? null] as const
  );

// Fin des chargements : ni spinner, ni squelette, ni progression.
export const waitForContent = (page: Page) =>
  expect(
    page.locator('[aria-busy="true"], main .animate-pulse'),
    "la page doit finir de charger"
  ).toHaveCount(0);

export const currentCrumb = (page: Page): Locator =>
  page.locator('main nav [aria-current="page"][data-slot="breadcrumb-page"]');

export const checkHeadings = async (page: Page): Promise<string[]> => {
  const count = await page.locator("main h1").count();
  return count === 1 ? [] : [`${count} titres h1 au lieu d'un`];
};

export const checkOverflow = async (
  page: Page,
  width: number
): Promise<string[]> => {
  await page.setViewportSize({ width, height: 900 });
  const found = await page.evaluate(async () => {
    // Deux images : la mise en page a suivi la nouvelle largeur.
    await new Promise((done) =>
      requestAnimationFrame(() => requestAnimationFrame(done))
    );
    const root = document.documentElement;
    const excess = root.scrollWidth - root.clientWidth;
    if (excess <= 0) return null;
    // Le dernier trouvé est le plus profond : c'est lui qui dépasse.
    const culprit = [...document.querySelectorAll("main *")]
      .filter((el) => el.getBoundingClientRect().right > root.clientWidth + 1)
      .at(-1);
    return {
      excess,
      culprit: culprit
        ? `<${culprit.tagName.toLowerCase()}> « ${(culprit.textContent ?? "").trim().slice(0, 40)} »`
        : "élément hors du contenu",
    };
  });
  return found
    ? [`à ${width} px, dépasse de ${found.excess} px : ${found.culprit}`]
    : [];
};

// Premiers segments des clés de traduction (`forms`, `list`…).
const KEY_ROOTS = new Set(
  globSync("src/**/locales/en/*.json").flatMap((file) => {
    const content: unknown = JSON.parse(readFileSync(file, "utf8"));
    return isRecord(content) ? Object.keys(content) : [];
  })
);

// Le code du site, où une clé inconnue des fichiers de textes est écrite.
const SOURCES = globSync("src/**/*.{ts,tsx}", {
  exclude: (path) => path.includes("__tests__"),
})
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");

const isTranslationKey = (word: string) =>
  /^[a-zA-Z]\w*(\.\w+)+$/.test(word) &&
  (KEY_ROOTS.has(word.split(".")[0]) || SOURCES.includes(`t("${word}"`));

// Une clé affichée telle quelle (`forms.login.title`) ou une variable non
// remplacée (`{{count}}`), dans les textes, les libellés et le titre d'onglet.
export const checkTranslations = async (
  page: Page,
  language: string
): Promise<string[]> => {
  const texts = await page.evaluate(() => [
    document.title,
    document.body.innerText,
    ...[
      ...document.querySelectorAll(
        "[aria-label], [placeholder], [alt], [title]"
      ),
    ].flatMap((el) =>
      ["aria-label", "placeholder", "alt", "title"].map(
        (name) => el.getAttribute(name) ?? ""
      )
    ),
  ]);
  const suspects = texts
    .flatMap((text) => text.split(/[\s"«»()]+/))
    .filter((word) => word.includes("{{") || isTranslationKey(word));
  return [...new Set(suspects)].map((word) => `${language} : « ${word} »`);
};

// Les règles les plus courantes d'axe ; les autres gardent leur texte anglais.
const RULE_LABELS: Record<string, string> = {
  "aria-valid-attr-value": "attribut ARIA qui ne mène à rien",
  "button-name": "bouton sans nom",
  "color-contrast": "contraste trop faible",
  "image-alt": "image sans texte de remplacement",
  label: "champ sans libellé",
  "label-content-name-mismatch": "nom différent du texte visible",
  "link-in-text-block": "lien reconnaissable à sa seule couleur",
  "link-name": "lien sans nom",
  "target-size": "cible de moins de 24 px",
};

// `« Livre d'or » #64748b sur #f1f5f9, 4.34 pour 4.5`
const describeNode = ({ html, any }: NodeResult): string => {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const label = /aria-label="([^"]*)"/.exec(html)?.[1];
  const id = /\sid="([^"]*)"/.exec(html)?.[1];
  const tag = /^<(\w+)/.exec(html)?.[1] ?? "élément";
  const name = `« ${(text || label || id || tag).slice(0, 30)} »`;

  const data: unknown = any[0]?.data;
  if (!isRecord(data) || typeof data.expectedContrastRatio !== "string")
    return name;
  return (
    `${name} ${String(data.fgColor)} sur ${String(data.bgColor)}, ` +
    `${String(data.contrastRatio)} pour ${String(data.expectedContrastRatio)}`
  );
};

// Règles WCAG 2.2 AA, sans le bouton des outils de React Query (développement).
export const checkAccessibility = async (
  page: Page,
  theme: string
): Promise<string[]> => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .exclude(".tsqd-parent-container")
    .analyze();
  return violations.flatMap(({ id, help, nodes }) => {
    // Le thème ne change que les couleurs.
    const rule =
      id === "color-contrast"
        ? `${theme}, ${RULE_LABELS[id]}`
        : (RULE_LABELS[id] ?? help);
    // Une ligne par couple de couleurs : c'est lui qu'on corrige.
    const byCause = new Map(
      nodes.map((node) => {
        const description = describeNode(node);
        return [
          id === "color-contrast"
            ? description.replace(/^« .* » /, "")
            : description,
          description,
        ];
      })
    );
    return [...byCause.values()].map((node) => `${rule} : ${node}`);
  });
};

// Un message d'erreur ou un texte d'aide que son champ ne cite pas : un lecteur
// d'écran arrivé sur le champ ne le lit pas.
const findUnlinkedTexts = (page: Page): Promise<string[]> =>
  page
    .locator(
      'main form :is([data-slot="field-error"], [data-slot="field-description"])'
    )
    .evaluateAll((texts) =>
      texts
        .filter(({ id, dataset }) => {
          const field =
            dataset.slot === "field-error" ? '[aria-invalid="true"]' : "";
          return (
            !id ||
            !document.querySelector(
              `${field}[aria-describedby~="${CSS.escape(id)}"]`
            )
          );
        })
        .map((text) => `texte sans champ : ${text.textContent}`)
    );

// Envoie le premier formulaire vide, avec au plus une adresse mal écrite, que
// les navigateurs vérifient d'eux-mêmes : le site doit répondre, par un message
// ou par une requête quand il est déjà prérempli.
export const checkEmptyForm = async (
  page: Page,
  writes: readonly string[]
): Promise<string[]> => {
  const form = page.locator("main form").first();
  if (!(await form.isVisible())) return [];
  const submit = form.locator('button[type="submit"]').first();
  if (!(await submit.isVisible()) || !(await submit.isEnabled())) return [];

  for (const email of await form.locator('input[type="email"]').all()) {
    await email.fill("visite");
  }
  const isLeftToBrowser = await form.evaluate(
    (el) =>
      el instanceof HTMLFormElement && !el.noValidate && !el.checkValidity()
  );
  if (isLeftToBrowser) return ["le navigateur affiche son propre message"];

  const url = page.url();
  const writesBefore = writes.length;
  await submit.click();
  try {
    await expect
      .poll(
        async () =>
          writes.length > writesBefore ||
          page.url() !== url ||
          (await page.locator('main form [role="alert"]').count()) > 0,
        { timeout: 3_000 }
      )
      .toBe(true);
  } catch {
    return ["envoyé vide, il ne dit rien"];
  }
  return findUnlinkedTexts(page);
};
