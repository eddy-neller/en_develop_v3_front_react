# Utiliser les types générés pour les réponses de l'API

> `bd0cbfc` · _Use the generated types for the API responses_
> lundi 28 décembre 2026, 19:23 · 33 fichiers, +237 −500 · sur `main`

## En bref

Tous les types de réponse écrits à la main sont remplacés par ceux de `cace306`. 500 lignes disparaissent, 237
arrivent.

```ts
// avant : recopié, et faux
export interface Partner { id: string; title: string; imageUrl: string | null; … }

// après
export type Partner = ApiResponse<"GET /community/partners/{id}">;
```

L'avantage est l'endroit de l'erreur : elle s'affiche dans **chaque composant** qui lit le champ disparu.

## Ce que la comparaison a révélé

- Un champ vide est **absent** de la réponse, pas `null`. Les types faits main l'ignoraient. D'où les petites
  corrections dans `PartnerImage`, `SiteScreenshot`, `UserUserbar`, `MemberProfileSections`, `MessageForm` et
  `MessageAddPage`.
- La boutique utilisait un seul type pour la liste et le détail d'une catégorie. Il y en a deux :
  `ShopCategorySummary` et `ShopCategory`.

## Fichier par fichier

### Les fichiers `types/` de treize modules

Chacun garde ses noms (`Contact`, `ForumTopic`…), le reste du code ne change donc presque pas. Quand le front en
sait plus que le schéma, il précise un champ :

```ts
export interface Contact extends ApiResponse<"GET /community/contacts/{id}"> {
  state: ContactState; // le schéma dit seulement « string »
}
```

### `AGENTS.md` et `docs/api-schema.md`

La règle : ne jamais écrire à la main la forme d'une réponse.

## À retenir

Ce que le front **envoie** reste écrit à la main : le schéma copié ne décrit que les réponses.

---

[← précédent](2026-12-28-1923-generate-the-response-types-from-the-api-schema.md) · [index](README.md) · [suivant →](2026-12-29-1313-run-the-pipeline-before-a-merge-not-after-it.md)
