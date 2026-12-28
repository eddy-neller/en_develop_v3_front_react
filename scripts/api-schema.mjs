// Recopie le schéma des réponses de l'API, publié par chaque service du back
// (`/api/docs.jsonopenapi`, en dev seulement), et en tire les types TypeScript.
// `src/fixtures.test.ts` compare les fixtures à la copie.
//
//   npm run api:schema   met la copie à jour ; relire ensuite `git diff`
//   npm run api:check    échoue si le back a changé depuis la copie
import { readFileSync, writeFileSync } from "node:fs";
import process from "node:process";
import { toTypes } from "./api-types.mjs";

// Les ports des services : la passerelle ne sert pas leur documentation.
const SERVICES = {
  identity: "http://localhost:20900",
  shop: "http://localhost:20910",
  community: "http://localhost:20920",
};
// Ce qui ne décrit pas la forme d'une réponse : un commentaire modifié dans le
// back ne doit pas changer la copie.
const IGNORED_KEYWORDS = ["description", "default", "example", "readOnly"];
const REF_PREFIX = "#/components/schemas/";

const fileOf = (path) => new URL(`../src/lib/${path}`, import.meta.url);

// Le schéma d'une valeur, réduit à sa forme. Un champ que le back n'annonce pas
// est refusé (`additionalProperties`) : c'est ainsi qu'un champ retiré ou
// renommé se voit dans une fixture qui le garde.
const toShape = (schema, addRef) => {
  if (schema.$ref) {
    const name = schema.$ref.replace(REF_PREFIX, "");
    addRef(name);
    return { $ref: `#/$defs/${name}` };
  }
  const shape = Object.fromEntries(
    Object.entries(schema).filter(([key]) => !IGNORED_KEYWORDS.includes(key))
  );
  if (schema.anyOf) shape.anyOf = schema.anyOf.map((s) => toShape(s, addRef));
  if (schema.items) shape.items = toShape(schema.items, addRef);
  if (typeof schema.additionalProperties === "object") {
    shape.additionalProperties = toShape(schema.additionalProperties, addRef);
  }
  if (schema.properties) {
    shape.properties = Object.fromEntries(
      Object.entries(schema.properties).map(([name, property]) => [
        name,
        toShape(property, addRef),
      ])
    );
    shape.additionalProperties = false;
  }
  return shape;
};

// `{ responses: { "GET /shop/products": schéma }, $defs }`, avec les adresses
// telles que le front les appelle.
const toResponses = ({ paths, components }) => {
  const responses = {};
  const $defs = {};
  const addRef = (name) => {
    if ($defs[name]) return;
    $defs[name] = {}; // avant de descendre : une catégorie contient des catégories
    $defs[name] = toShape(components.schemas[name], addRef);
  };

  for (const [path, operations] of Object.entries(paths)) {
    for (const [method, operation] of Object.entries(operations)) {
      const success = Object.entries(operation.responses ?? {}).find(([code]) =>
        code.startsWith("2")
      )?.[1];
      const schema = success?.content?.["application/json"]?.schema;
      if (!schema) continue;
      const name = `${method.toUpperCase()} ${path.replace(/^\/api/, "")}`;
      responses[name] = toShape(schema, addRef);
    }
  }
  return { responses, $defs };
};

const readLive = async (service) => {
  const url = `${SERVICES[service]}/api/docs.jsonopenapi`;
  const response = await fetch(url).catch(() => undefined);
  if (!response?.ok) {
    throw new Error(
      `${url} : ${response?.status ?? "pas de réponse"}. La pile back_php doit tourner, à jour.`
    );
  }
  return toResponses(await response.json());
};

const readSaved = (path) => {
  try {
    return readFileSync(fileOf(path), "utf8");
  } catch {
    return "";
  }
};

try {
  const services = Object.keys(SERVICES);
  const schemas = await Promise.all(services.map(readLive));
  const files = {
    ...Object.fromEntries(
      services.map((service, i) => [
        `utils/tests/apiSchema/${service}.json`,
        `${JSON.stringify(schemas[i], null, 2)}\n`,
      ])
    ),
    "api/apiResponses.ts": await toTypes(schemas),
  };
  const changed = Object.entries(files).filter(
    ([path, content]) => readSaved(path) !== content
  );
  const paths = changed.map(([path]) => `src/lib/${path}`).join(", ");

  if (process.argv.includes("--check")) {
    if (changed.length > 0) {
      throw new Error(
        `L'API ne correspond plus à ${paths} : lancer \`npm run api:schema\`, relire \`git diff\`, puis \`npm run typecheck\` et \`npx vitest run src/fixtures.test.ts\`.`
      );
    }
  } else {
    changed.forEach(([path, content]) => writeFileSync(fileOf(path), content));
  }
  console.log(changed.length > 0 ? `Mis à jour : ${paths}` : "À jour.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
