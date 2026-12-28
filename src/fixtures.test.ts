import { Ajv2020, type AnySchema } from "ajv/dist/2020.js";
import communitySchema from "@/lib/utils/tests/apiSchema/community.json";
import identitySchema from "@/lib/utils/tests/apiSchema/identity.json";
import shopSchema from "@/lib/utils/tests/apiSchema/shop.json";

// Chaque fixture doit être une réponse que l'API peut rendre. Le schéma vient
// du back : `npm run api:schema` le recopie, et un champ renommé ou retiré
// là-bas fait échouer ce test au lieu de passer inaperçu.

interface ServiceSchema {
  responses: Record<string, AnySchema>;
  $defs: Record<string, AnySchema>;
}

const SERVICES: Record<string, ServiceSchema> = {
  identity: identitySchema,
  shop: shopSchema,
  community: communitySchema,
};

// La requête dont chaque fixture est la réponse.
const REQUESTS: Record<string, string> = {
  "Contact/contacts": "GET /community/contacts",
  "Contact/contacts-ignored": "GET /community/contacts/received",
  "Contact/contacts-received": "GET /community/contacts/received",
  "Contact/contacts-sent": "GET /community/contacts/sent",
  "Forum/categories": "GET /community/forum/categories",
  "Forum/post": "GET /community/forum/posts/{id}",
  "Forum/posts": "GET /community/forum/posts",
  "Forum/topic": "GET /community/forum/topics/{id}",
  "Forum/topic-closed": "GET /community/forum/topics/{id}",
  "Forum/topics": "GET /community/forum/topics",
  "Gallery/categories": "GET /community/gallery/categories",
  "Gallery/categories-children": "GET /community/gallery/categories",
  "Gallery/category": "GET /community/gallery/categories/{id}",
  "Gallery/category-child": "GET /community/gallery/categories/{id}",
  "Gallery/category-parent": "GET /community/gallery/categories/{id}",
  "Gallery/images": "GET /community/gallery/images",
  "Guestbook/signature": "GET /community/signatures/{id}",
  "Guestbook/signature-short": "GET /community/signatures/{id}",
  "Guestbook/signatures": "GET /community/signatures",
  "Jukebox/categories": "GET /community/jukebox/categories",
  "Jukebox/categories-children": "GET /community/jukebox/categories",
  "Jukebox/category": "GET /community/jukebox/categories/{id}",
  "Jukebox/category-child": "GET /community/jukebox/categories/{id}",
  "Jukebox/songs": "GET /community/jukebox/categories/{id}/songs",
  "Mailbox/message": "GET /community/mailbox/received/{id}",
  "Mailbox/message-deleted": "GET /community/mailbox/received/{id}",
  "Mailbox/messages-inbox": "GET /community/mailbox/received",
  "Mailbox/messages-read": "GET /community/mailbox/received",
  "Mailbox/sent-message": "POST /community/mailbox/sent",
  "News/article": "GET /community/news/articles/{id}",
  "News/article-pending": "GET /community/news/articles/{id}",
  "News/articles": "GET /community/news/articles",
  "News/comment": "GET /community/news/comments/{id}",
  "News/comments": "GET /community/news/comments",
  "Partner/partner": "GET /community/partners/{id}",
  "Partner/partners": "GET /community/partners",
  "Portfolio/site": "GET /community/sites/{id}",
  "Portfolio/sites": "GET /community/sites",
  "Shop/addresses": "GET /shop/me/addresses",
  "Shop/cart": "GET /shop/me/cart",
  "Shop/cart-empty": "GET /shop/me/cart",
  "Shop/categories": "GET /shop/categories",
  "Shop/categories-children": "GET /shop/categories",
  "Shop/categories-children-fr": "GET /shop/categories",
  "Shop/categories-fr": "GET /shop/categories",
  "Shop/category": "GET /shop/categories/{id}",
  "Shop/product": "GET /shop/products/{id}",
  "Shop/product-dock": "GET /shop/products/{id}",
  "Shop/products": "GET /shop/products",
  "Survey/question": "GET /community/survey/questions/{id}",
  "Survey/question-other": "GET /community/survey/questions/{id}",
  "Survey/questions": "GET /community/survey/questions",
  "User/member": "GET /community/members/me",
  "User/member-anonymous": "GET /community/members/{userAccountId}",
  "User/member-other": "GET /community/members/{userAccountId}",
  "User/member-userbar": "GET /community/members/me",
  "User/user-admin": "GET /users/me",
  "User/user-member": "GET /users/me",
  "User/user-member-empty": "GET /users/me",
  "User/user-moder": "GET /users/me",
};

const files = import.meta.glob<unknown>(
  "./features/*/__tests__/fixtures/*.json",
  { eager: true, import: "default" }
);
const fixtures = Object.fromEntries(
  Object.entries(files).map(([path, content]) => [
    path.replace(
      /^.*features\/(\w+)\/__tests__\/fixtures\/(.+)\.json$/,
      "$1/$2"
    ),
    content,
  ])
);

const ajv = new Ajv2020({
  allErrors: true,
  allowUnionTypes: true,
  formats: {
    "date-time": /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:\d\d)$/,
  },
});

// Ce qui sépare une valeur de la réponse annoncée, une ligne par écart.
const differences = (request: string, value: unknown): string[] => {
  const service = Object.values(SERVICES).find(
    ({ responses }) => request in responses
  );
  if (!service) return [`le back n'a plus « ${request} »`];

  const { responses, $defs } = service;
  const validate = ajv.compile({ allOf: [responses[request]], $defs });
  if (validate(value)) return [];

  return (validate.errors ?? []).map(
    ({ instancePath, message = "", params }) =>
      `${instancePath || "/"} ${message} ${JSON.stringify(params)}`
  );
};

describe("fixtures", () => {
  it("should all name the request they answer", () => {
    expect(Object.keys(fixtures).sort()).toEqual(Object.keys(REQUESTS).sort());
  });

  it.each(Object.entries(REQUESTS))(
    "should match the API schema: %s",
    (name, request) => {
      expect(differences(request, fixtures[name]).join("\n")).toBe("");
    }
  );
});
