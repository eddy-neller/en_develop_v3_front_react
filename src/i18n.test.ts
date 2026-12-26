import i18n from "@/i18n";
import { isRecord } from "@/lib/utils/typeGuards";

// `/src/features/News/locales/fr/news.json` → ["fr", "news"]
const LOCALE_FILES = Object.keys(
  import.meta.glob("/src/**/locales/*/*.json")
).map((path) =>
  path
    .replace(/\.json$/, "")
    .split("/")
    .slice(-2)
);

// Toutes les clés d'un fichier, à plat : `forms.avatar.hint`.
const flatKeys = (value: unknown, prefix = ""): string[] =>
  isRecord(value)
    ? Object.entries(value).flatMap(([key, child]) =>
        flatKeys(child, prefix ? `${prefix}.${key}` : key)
      )
    : [prefix];

describe("i18n", () => {
  // Un namespace sans règle dans `resourcesToBackend` afficherait ses clés.
  it.each(LOCALE_FILES)("should load %s/%s", async (lng, ns) => {
    await i18n.changeLanguage(lng);

    expect(i18n.hasResourceBundle(lng, ns)).toBe(true);
  });

  // Un lecteur d'écran choisit sa prononciation d'après `<html lang>`.
  it.each(["fr", "en"])("should declare the page in %s", async (lng) => {
    document.documentElement.lang = "";

    await i18n.changeLanguage(lng);

    expect(document.documentElement.lang).toBe(lng);
  });

  it("should translate every namespace in both languages", () => {
    const namespaces = (lng: string) =>
      LOCALE_FILES.filter(([fileLng]) => fileLng === lng)
        .map(([, ns]) => ns)
        .sort();

    expect(namespaces("fr")).toEqual(namespaces("en"));
  });

  // Une clé absente en français s'afficherait en anglais, sans erreur.
  it.each(LOCALE_FILES.filter(([lng]) => lng === "fr").map(([, ns]) => ns))(
    "should have the same keys in both languages for %s",
    async (ns) => {
      await i18n.changeLanguage("fr");
      await i18n.changeLanguage("en");
      const keys = (lng: string) =>
        flatKeys(i18n.getResourceBundle(lng, ns))
          // Pluriel du français seul (« 1 000 000 de clics »).
          .filter((key) => !key.endsWith("_many"))
          .sort();

      expect(keys("fr")).toEqual(keys("en"));
    }
  );
});
