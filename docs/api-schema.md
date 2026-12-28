# Le schéma de l'API : types et fixtures

Le front garde une copie du schéma que le back publie. Elle sert deux fois :

- **les types des réponses en sont générés** : si le back renomme un champ, le
  typage échoue dans chaque composant qui le lit ;
- **chaque fixture lui est comparée** : sans cela, les réponses JSON écrites à la
  main pour les tests garderaient l'ancienne forme, et les tests resteraient
  verts alors que le site est cassé.

## Le trajet

```text
back : ressources PHP (types, @var, groupes)
  │
  ▼
GET /api/docs.jsonopenapi              un par service, en dev et en test seulement
  │  npm run api:schema   recopie le schéma et en tire les types
  │  npm run api:check    échoue si le back a changé depuis
  │
  ├─► src/lib/utils/tests/apiSchema/*.json    la copie, committée
  │     └─ src/fixtures.test.ts               y compare les fixtures
  │
  └─► src/lib/api/apiResponses.ts             les types, committés
        └─ src/features/*/types/*.ts          les nomment pour le code
```

Trois contrôles, trois rôles :

| Contrôle           | Question                                  | Pile back  | Lancé par                                |
| ------------------ | ----------------------------------------- | ---------- | ---------------------------------------- |
| `api:check`        | le back a-t-il changé depuis la copie ?   | nécessaire | la visite des pages, `npm run e2e:pages` |
| `fixtures.test.ts` | chaque fixture respecte-t-elle la copie ? | inutile    | `npm run test`, `npm run test:ci`        |
| `typecheck`        | le code lit-il des champs qui existent ?  | inutile    | le hook, `npm run test:ci`               |

Tant que la copie n'est pas mise à jour, les deux derniers ne voient pas un
changement du back : c'est `api:check` qui donne l'alerte.

## Que faire quand…

### `api:check` échoue

- **« L'API ne correspond plus à … »** :
  1. `npm run api:schema` met la copie et les types à jour ;
  2. `git diff src/lib/api/apiResponses.ts` montre ce qui a changé dans l'API ;
  3. `npm run typecheck` donne le code à corriger ;
  4. `npx vitest run src/fixtures.test.ts` donne les fixtures à corriger ;
  5. committer la copie et les types avec les corrections.
- **« 404 »** : le service tourne sur une version sans ce schéma.
- **« pas de réponse »** : la pile `back_php` est arrêtée.

Si le changement n'était pas voulu, c'est le back qu'il faut corriger, pas la
copie.

### `fixtures.test.ts` échoue

Une ligne par écart, avec l'endroit dans la fixture (`/0` : premier élément) :

| Message                                            | Sens                                                  |
| -------------------------------------------------- | ----------------------------------------------------- |
| `/0 must have required property 'unitPrice'`       | l'API envoie toujours ce champ, la fixture ne l'a pas |
| `/0 must NOT have additional properties … "price"` | la fixture a un champ que cette requête ne rend pas   |
| `/price must be number`                            | mauvais type                                          |
| `le back n'a plus « GET /… »`                      | la requête a disparu, ou son adresse a changé         |
| `should all name the request they answer`          | une fixture manque dans `REQUESTS`, ou n'existe plus  |

Un renommage donne les deux premiers à la fois. Un champ « en trop » vient
souvent d'une confusion entre la liste et le détail, qui n'ont pas les mêmes
champs.

### J'ai besoin du type d'une réponse

Le nommer dans `types/` de la feature, d'après sa requête :

```ts
import type { ApiListItem, ApiResponse } from "@/lib/api/apiResponses";

// Une réponse seule
export type ShopProductDetail = ApiResponse<"GET /shop/products/{id}">;
// Un élément d'une liste
export type ShopProductSummary = ApiListItem<"GET /shop/products">;
// Un objet imbriqué
export type CartLine = Cart["items"][number];
```

Quand le front en sait plus que le schéma, `extends` précise un champ. TypeScript
refuse une précision contraire au schéma :

```ts
export interface Contact extends ApiResponse<"GET /community/contacts/{id}"> {
  // Le schéma dit seulement `string`.
  state: ContactState;
}
```

Un champ `?: T | null` est absent de la réponse quand il est vide : lire
`champ ?? null`, ou accepter `undefined`.

Les corps de requête (`XxxPayload`) et les paramètres de liste restent écrits à la
main : le schéma recopié ne décrit que les réponses.

### J'ajoute une fixture

L'ajouter à `REQUESTS`, dans `src/fixtures.test.ts`, avec la requête dont elle est
la réponse :

```ts
"Shop/product": "GET /shop/products/{id}",
```

L'adresse est celle que le front appelle, avec les paramètres du back entre
accolades. La liste complète est sous `responses`, dans les fichiers de
`apiSchema/`.

### J'ajoute ou je modifie une ressource côté back

Le `@var` d'une propriété `array` fait partie du contrat : c'est le seul endroit
où son contenu est décrit.

```php
/** @var list<self>|null */                              // une liste
/** @var array{id: string, username: string|null}|null */ // un objet
/** @var array<string, mixed> */                         // refusé par OpenApiSchemaTest
```

Relancer ensuite `npm run api:schema` ici.

## Comment le back décrit ses réponses

API Platform ne suffisait pas : objets imbriqués vides, rien d'obligatoire, même
forme pour la liste et le détail. Deux décorateurs, identiques dans les trois
services (`src/Infrastructure/ApiPlatform/JsonSchema/`), complètent son schéma :

- **`AutoGroupSchemaFactory`** dit quels champs sont envoyés. Les groupes de
  sérialisation sont ajoutés par `AutoGroup` pendant la requête, donc invisibles
  pour le générateur : il les lui donne. D'où deux schémas par ressource,
  `ShopProduct-item` (détail) et `ShopProduct-col` (liste). Une ressource
  imbriquée suit les groupes de son parent et porte son nom :
  `ShopCategory-ShopProduct.item`.
- **`PhpDocPropertyMetadataFactory`** dit de quel type est un champ, et s'il est
  toujours présent. Il lit les `@var` et marque `required` les propriétés ni
  nullables, ni protégées par `security`.

Ils n'existent pas en production et n'agissent que pendant la génération du
schéma : les réponses de l'API n'en dépendent pas.

**`null` ou absent ?** L'API retire les champs à `null` au premier niveau d'une
ressource, mais les garde dans les objets décrits par `array{…}`. Un champ
nullable est donc facultatif dans le premier cas, obligatoire et nullable dans le
second. Côté TypeScript : `champ?: T | null` et `champ: T | null`.

## Comment le front fait sa copie

`scripts/api-schema.mjs` lit les trois services sur leurs ports directs (20900,
20910, 20920), car la passerelle ne publie pas leur documentation. Il en garde
seulement la forme des réponses :

- les descriptions sont retirées : reformuler un commentaire du back ne donne pas
  d'alerte ;
- chaque objet reçoit `additionalProperties: false`. Un schéma JSON accepte par
  défaut les champs inconnus : sans cette ligne, un champ retiré du back
  passerait inaperçu.

`scripts/api-types.mjs` traduit ensuite cette copie en types. Il ne connaît que
les mots-clés que le back emploie aujourd'hui : un nouveau (`enum`…) arrête la
commande avec son nom, au lieu de donner un type faux. L'ajouter alors à `toType`.

Ces fichiers sont générés : ne jamais les modifier à la main. `api:check` le
verrait.

## Ce que ces contrôles ne voient pas

- **Un `null` que l'API n'enverrait pas** : `"imageUrl": null` est accepté au
  premier niveau, alors que l'API omet le champ.
- **Un changement de sens** : un prix qui passe des euros aux centimes garde le
  même type.
- **Les objets écrits dans un test** au lieu d'une fixture, et les données
  envoyées à l'API.
- **Certains types dans un `array{…}`** : ce que `schemaOf()` ne connaît pas (un
  objet, une énumération) est annoncé `string`, et une table
  `array<string, …>` y passe pour une liste. Compléter cette méthode avant
  d'utiliser un tel type.
