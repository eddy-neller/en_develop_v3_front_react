// Traduit le schéma des réponses en types TypeScript. Il n'emploie que quelques
// mots-clés (voir `toShape`) : un nouveau arrête la génération, plutôt que de
// donner un type faux.
import { format } from "prettier";

const KEYWORDS = new Set([
  "$ref",
  "anyOf",
  "type",
  "format",
  "items",
  "properties",
  "required",
  "additionalProperties",
]);
const PRIMITIVES = {
  string: "string",
  integer: "number",
  number: "number",
  boolean: "boolean",
  null: "null",
};

// `ShopCategory-ShopProduct.item` → `ShopCategoryShopProductItem`
const toName = (definition) =>
  definition
    .split(/[^A-Za-z0-9]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

const toObject = ({ properties, required = [], additionalProperties }) => {
  if (!properties) return `Record<string, ${toType(additionalProperties)}>`;
  const fields = Object.entries(properties).map(
    ([name, schema]) =>
      `${JSON.stringify(name)}${required.includes(name) ? "" : "?"}: ${toType(schema)};`
  );
  return `{ ${fields.join("\n")} }`;
};

const toType = (schema) => {
  const unknown = Object.keys(schema).find((key) => !KEYWORDS.has(key));
  if (unknown) throw new Error(`« ${unknown} » : mot-clé à traduire en type.`);

  if (schema.$ref) return toName(schema.$ref.replace("#/$defs/", ""));
  if (schema.anyOf) return schema.anyOf.map(toType).join(" | ");
  return [schema.type]
    .flat()
    .map((type) => {
      if (type === "array") return `(${toType(schema.items)})[]`;
      if (type === "object") return toObject(schema);
      if (type in PRIMITIVES) return PRIMITIVES[type];
      throw new Error(`« ${type} » : type à traduire.`);
    })
    .join(" | ");
};

// `services` : la copie de chaque service, `{ responses, $defs }`.
export const toTypes = (services) => {
  const definitions = services.flatMap(({ $defs }) => Object.entries($defs));
  const names = definitions.map(([name]) => toName(name));
  const twice = names.find((name, i) => names.indexOf(name) !== i);
  if (twice) throw new Error(`Deux schémas donnent le type « ${twice} ».`);

  const interfaces = definitions.map(
    ([name, schema]) => `interface ${toName(name)} ${toObject(schema)}`
  );
  const responses = services
    .flatMap((service) => Object.entries(service.responses))
    .map(
      ([request, schema]) => `${JSON.stringify(request)}: ${toType(schema)};`
    );

  return format(
    `// Écrit par \`npm run api:schema\` : ne pas modifier. Voir docs/api-schema.md.

${interfaces.join("\n\n")}

interface ApiResponses {
${responses.join("\n")}
}

// La réponse d'une requête : \`ApiResponse<"GET /users/me">\`.
export type ApiResponse<Request extends keyof ApiResponses> =
  ApiResponses[Request];

type ListRequest = {
  [Request in keyof ApiResponses]: ApiResponses[Request] extends unknown[]
    ? Request
    : never;
}[keyof ApiResponses];

// Un élément d'une liste : \`ApiListItem<"GET /shop/products">\`.
export type ApiListItem<Request extends ListRequest> =
  ApiResponses[Request][number];
`,
    { parser: "typescript", trailingComma: "es5" }
  );
};
