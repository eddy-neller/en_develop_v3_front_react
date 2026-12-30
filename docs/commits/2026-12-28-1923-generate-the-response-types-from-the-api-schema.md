# Générer les types des réponses depuis le schéma de l'API

> `cace306` · _Generate the response types from the API schema_
> lundi 28 décembre 2026, 19:23 · 3 fichiers, +1051 −14 · sur `main`

## En bref

Depuis `0470726`, le front possède une copie exacte du schéma. Écrire encore les types à la main n'a plus de sens :
`npm run api:schema` les génère aussi.

```ts
ApiResponse<"GET /users/me">; // la réponse d'une requête
ApiListItem<"GET /shop/products">; // un élément d'une liste
```

## Fichier par fichier

### `scripts/api-types.mjs` _(nouveau)_

Il traduit le schéma en TypeScript, en une centaine de lignes. Pourquoi ne pas prendre l'outil habituel,
`openapi-typescript` ? Il demande TypeScript 5, et le projet est en version 6.

Le script ne connaît que les huit mots-clés employés par le back. Un neuvième **arrête** la génération avec son nom,
au lieu de donner un type faux. C'est ce qui rend acceptable un outil fait maison aussi court.

### `scripts/api-schema.mjs`

Il écrit et contrôle maintenant quatre fichiers : trois copies et les types.

### `src/lib/api/apiResponses.ts` _(nouveau)_

929 lignes générées. Les deux types exportés, à la fin, vérifient que la requête existe : une adresse inconnue ne
compile pas.

## À retenir

Rien ne les utilise encore : c'est le commit suivant.

---

[← précédent](2026-12-28-1916-stop-announcing-a-user-after-a-password-change.md) · [index](README.md) · [suivant →](2026-12-28-1923-use-the-generated-types-for-the-api-responses.md)
