# Interdire le type `any`

> `49ff4b2` · _Enforce type-aware linting and remove unsafe any usages_
> lundi 30 novembre 2026, 04:06 · 28 fichiers, +354 −93 · sur `main`

## Le changement

- ESLint lit maintenant les types.
- `apiErrorPayload.ts` _(nouveau)_ : une erreur du serveur est vérifiée avant d'être lue.
- `npm run typecheck` _(nouveau)_, lancé avant les tests.

---

[← précédent](2026-09-09-1320-remove-cart-context-and-cut-needless-re-renders.md) · [index](README.md) · [suivant →](2026-11-30-0422-align-the-git-workflow-with-the-php-backend.md)
