# Donner à chaque test de page son propre cache

> `50fea17` · _Give each page test its own query cache_
> lundi 28 décembre 2026, 16:51 · 12 fichiers, +32 −93 · sur `main`

## En bref

Les pages lisent l'API à travers un cache (React Query). L'outil de test `renderPage` en gardait **un seul pour tout
le fichier**. Un test pouvait donc réussir grâce aux données d'un autre. `AGENTS.md` annonçait pourtant un cache
neuf à chaque fois.

## Fichier par fichier

### `src/lib/utils/tests/testQueryClient.ts` _(nouveau)_

`createTestQueryClient()`, la fabrique unique. Elle existait en trois exemplaires, dans les trois outils de rendu,
et l'un d'eux avait divergé.

### `renderPage.tsx`, `renderComponent.tsx`, `renderHook.tsx`

Ils l'appellent, et `renderPage` le fait maintenant **à chaque rendu**.

### Sept fichiers de tests

Ils vidaient le cache à la main dans un `afterEach`. Ces contournements disparaissent.

---

[← précédent](2026-12-28-1648-show-where-a-testing-library-query-fails.md) · [index](README.md) · [suivant →](2026-12-28-1713-check-that-every-member-page-is-closed-to-guests.md)
