# Comparer les données de test au schéma de l'API

> `0470726` · _Compare the test fixtures to the schema of the API_
> lundi 28 décembre 2026, 18:27 · 11 fichiers, +4638 −5 · sur `main`

## En bref

`3cb5ba4` a réparé les fixtures. Ce commit empêche qu'elles se trompent à nouveau, en les comparant au schéma que le
back publie :

```text
back, en marche ──npm run api:schema──► copie du schéma, dans le dépôt ──► fixtures.test.ts
       └────────npm run api:check────► le back a-t-il changé depuis ?       (sans réseau)
```

Deux contrôles, parce qu'il y a deux questions. Les tests ordinaires ne doivent pas dépendre d'un back en marche :
ils utilisent la copie. Mais une copie vieillit : `api:check` la compare au vrai back.

## Fichier par fichier

### `scripts/api-schema.mjs` _(nouveau)_

Il lit les trois services et ne garde que la **forme** des réponses. Deux choix à comprendre :

- les descriptions sont retirées : reformuler un commentaire dans le back ne doit pas donner d'alerte ;
- chaque objet reçoit `additionalProperties: false`. Un schéma JSON accepte par défaut les champs inconnus : sans
  cette ligne, un champ **retiré** du back passerait inaperçu.

### `src/fixtures.test.ts` _(nouveau)_

Chaque fixture est associée à la requête dont elle est la réponse, puis validée (avec `ajv`). Une fixture oubliée
dans la liste fait échouer le test.

### `e2e/pages/api-schema.spec.ts` _(nouveau)_

La visite des pages, qui a besoin du back de toute façon, lance `api:check`.

### Les trois fichiers de `apiSchema/`

Plus de 4 000 lignes générées, à ne jamais modifier à la main.

## À retenir

Il fallait que le back décrive ses réponses avec précision. C'est ce que font les commits `b42fe99` de
`service_community` et leurs équivalents dans les deux autres services.

---

[← précédent](2026-12-28-1827-align-the-fixtures-and-the-user-type-with-the-api.md) · [index](README.md) · [suivant →](2026-12-28-1853-document-how-the-fixtures-are-checked-against-the-api.md)
