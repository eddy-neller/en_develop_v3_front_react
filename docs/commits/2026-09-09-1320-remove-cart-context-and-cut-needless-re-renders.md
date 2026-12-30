# Retirer le contexte du panier

> `d32fe4c` · _Remove cart context and cut needless re-renders_
> mercredi 9 septembre 2026, 13:20 · 26 fichiers, +521 −340 · sur `main`

## En bref

React Query garde déjà le panier et évite les demandes en double. Le contexte ajoutait une couche, et désactivait **tous** les
boutons « Ajouter » quand un seul travaillait.

## Fichier par fichier

- `CartContext.tsx` : supprimé.
- `BreadcrumbContext.tsx` : coupé en deux. Une page qui écrit le fil d'Ariane ne se redessine plus quand il change.
- `App.tsx` : le routeur est créé une seule fois.
- `helper.ts` : prix et dates réutilisent leur outil de mise en forme.

---

[← précédent](2026-09-02-0636-load-mongodb-root-categories.md) · [index](README.md) · [suivant →](2026-11-30-0406-enforce-type-aware-linting-and-remove-unsafe-any-usages.md)
