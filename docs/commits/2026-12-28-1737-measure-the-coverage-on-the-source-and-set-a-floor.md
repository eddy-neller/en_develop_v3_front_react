# Mesurer la couverture sur le code écrit, et fixer un minimum

> `e5d731d` · _Measure the coverage on the source and set a floor_
> lundi 28 décembre 2026, 17:37 · 2 fichiers, +29 −23 · sur `main`

## En bref

La couverture dit quelle part du code est exécutée par les tests. Ici, le React Compiler transforme les composants
et ajoute ses propres conditions (« cette valeur a-t-elle changé ? »). Le rapport les comptait comme du code non
testé.

## Fichier par fichier

### `vitest.config.ts`

- Le compilateur est coupé **seulement** quand on mesure la couverture. Les tests ordinaires tournent toujours sur le
  code compilé, celui qui part en production.
- `lib`, `contexts` et `layouts` étaient exclus : ils sont comptés.
- Un minimum est fixé, juste sous le niveau atteint (95 % des instructions, 90 % des branches). En dessous, la
  commande échoue.

### `AGENTS.md`

La consigne en cas d'échec : tester ce qui manque, plutôt que baisser le minimum. Et mesurer la suite entière : sur
quelques fichiers, le minimum n'est jamais atteint.

---

[← précédent](2026-12-28-1733-lint-the-tests-with-the-community-rules.md) · [index](README.md) · [suivant →](2026-12-28-1742-test-the-add-to-cart-action.md)
