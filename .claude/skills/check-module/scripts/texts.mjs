// Contrôle des fichiers de textes d'un module, sans navigateur.
//   node texts.mjs <racine du front> <dossier de textes contenant fr/ et en/> [namespace…]
// Rend des candidats : une clé peut être utilisée d'une façon que l'analyse ne
// voit pas, un texte peut être le même dans les deux langues.
import { readFileSync, readdirSync } from "node:fs";
import { basename, join } from "node:path";
import process from "node:process";

const [root, localesDir, ...only] = process.argv.slice(2);
const PLURAL = /_(zero|one|two|few|many|other)$/;

const flatten = (value, prefix = "") =>
  Object.entries(value).flatMap(([key, child]) =>
    child !== null && typeof child === "object"
      ? flatten(child, `${prefix}${key}.`)
      : [[`${prefix}${key}`, String(child)]]
  );
const read = (lng, file) =>
  new Map(flatten(JSON.parse(readFileSync(join(localesDir, lng, file)))));
// Le texte à lire : une lettre remplace les variables et le nom du site.
const words = (text) => text.replace(/\{\{.*?\}\}|E\.N Develop/g, "x");
const base = (key) => key.replace(PLURAL, "");
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const sources = readdirSync(join(root, "src"), {
  recursive: true,
  withFileTypes: true,
})
  .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name))
  .map((entry) => join(entry.parentPath, entry.name))
  .filter((path) => !path.includes("__tests__") && !/\.test\./.test(path))
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");
// `list.tabs.${tab}` : toute clé de cette forme est utilisée.
const patterns = [...sources.matchAll(/`([^`\n]*\$\{[^`\n]*)`/g)]
  .map(([, text]) => text.replace(/^[\w-]+:/, ""))
  .filter((text) => /^[\w-]+\./.test(text))
  .map(
    (text) =>
      new RegExp(
        `^${text
          .split(/\$\{[^}]*\}/)
          .map(escape)
          .join("[\\w.-]+")}$`
      )
  );
const isUsed = (key) =>
  new RegExp(`["'\`:]${escape(key)}["'\`]`).test(sources) ||
  patterns.some((pattern) => pattern.test(key));

const files = readdirSync(join(localesDir, "fr")).filter(
  (file) => only.length === 0 || only.includes(basename(file, ".json"))
);
let count = 0;
const show = (title, lines) => {
  if (lines.length === 0) return;
  count += lines.length;
  console.log(`\n${title}`);
  for (const line of lines) console.log(`- ${line}`);
};

for (const file of files) {
  const ns = basename(file, ".json");
  const fr = read("fr", file);
  const en = read("en", file);
  const frBases = new Set([...fr.keys()].map(base));
  const enBases = new Set([...en.keys()].map(base));

  show(
    `${ns} : absente en anglais`,
    [...frBases].filter((k) => !enBases.has(k))
  );
  show(
    `${ns} : absente en français`,
    [...enBases].filter((k) => !frBases.has(k))
  );
  show(
    `${ns} : peut-être inutilisée`,
    [...frBases].filter((key) => !isUsed(key))
  );
  show(
    `${ns} : même texte dans les deux langues`,
    [...fr]
      .filter(
        ([key, text]) =>
          en.get(key) === text && /[a-z]{3,} +[a-z]{2,}/i.test(words(text))
      )
      .map(([key, text]) => `${key} : « ${text} »`)
  );
  show(
    `${ns} : espace avant la ponctuation en anglais`,
    [...en]
      .filter(([, text]) => /\s[:;!?](\s|$)/.test(words(text)))
      .map(([k, t]) => `${k} : « ${t} »`)
  );
  show(
    `${ns} : pas d'espace avant la ponctuation en français`,
    [...fr]
      .filter(([, text]) => /[\p{L}\p{N})}»][:;!?](\s|$)/u.test(words(text)))
      .map(([k, t]) => `${k} : « ${t} »`)
  );
}
console.log(
  count === 0 ? "\nRien à signaler." : `\n${count} points à regarder.`
);
