# Vérifier que toute page de membre est fermée aux visiteurs

> `7740005` · _Check that every member page is closed to guests_
> lundi 28 décembre 2026, 17:13 · 7 fichiers, +64 −26 · sur `main`

## En bref

Les pages de membre sont protégées par une « garde » dans les routes. Mais l'outil de test remplace cette garde
par une fausse. Douze pages n'avaient donc aucun test de leur redirection.

## L'idée

La liste des pages à contrôler ne vient **pas des routes**. Une page sortie de sa garde par erreur disparaîtrait de
la liste en même temps, et le test resterait vert. Elle vient de `e2e/pages/pages.ts`, où chaque page déclare qui
peut l'ouvrir (`viewers`) :

```text
page sans « guest » dans pages.ts  →  doit se trouver sous la garde dans les routes
```

## Fichier par fichier

| Fichier                                          | Ce qui change                                                                            |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `e2e/pages/pages.ts`                             | `MEMBER_ROUTES`, déduite de `viewers`                                                    |
| `src/routes.test.tsx`                            | vérifie la garde, dans les deux sens : ces pages-là et **seulement** elles               |
| `e2e/auth/guards.spec.ts`                        | ouvre chacune en visiteur, dans un vrai navigateur ; sa liste écrite à la main disparaît |
| `AGENTS.md`, `e2e/README.md`, skill `check-auth` | la règle pour une nouvelle page                                                          |

---

[← précédent](2026-12-28-1651-give-each-page-test-its-own-query-cache.md) · [index](README.md) · [suivant →](2026-12-28-1721-remove-the-unused-mock-of-the-formatters.md)
