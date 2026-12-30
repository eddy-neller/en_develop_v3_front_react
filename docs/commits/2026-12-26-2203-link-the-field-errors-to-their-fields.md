# Relier chaque erreur à son champ

> `78f62d5` · _Link the field errors to their fields_
> samedi 26 décembre 2026, 22:03 · 8 fichiers, +156 −17 · sur `main`

## Le changement : `field.tsx`

Le cadre du champ fait le lien tout seul. Les formulaires n'ont rien à écrire.

## Les tests

| Cas                   | Ce qu'il prouve                        |
| --------------------- | -------------------------------------- |
| deux champs en erreur | chacun a la sienne                     |
| champ valide          | aucune description                     |
| groupe de champs      | son erreur ne se mélange pas aux leurs |

---

[← précédent](2026-12-26-2044-run-the-browser-tests-on-the-server-already-started.md) · [index](README.md) · [suivant →](2026-12-26-2203-report-the-field-errors-linked-to-no-field-in-the-page-tour.md)
