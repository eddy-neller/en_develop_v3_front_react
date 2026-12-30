# Accélérer la CI

> `4017e56` · _Speed up CI and drop duplicate pipelines_
> dimanche 6 décembre 2026, 08:58 · 2 fichiers, +63 −25 · sur `main`

## Le changement : `.gitlab-ci.yml`

- Le cache npm n'était jamais utilisé : le job avait le sien, qui remplaçait l'autre.
- Les tests sont répartis sur trois machines.
- Un seul pipeline par changement, aucun pour la documentation.

---

[← précédent](2026-12-06-0837-use-functional-updates-for-password-visibility-toggles.md) · [index](README.md) · [suivant →](2026-12-06-0906-document-read-only-state-and-the-updater-form.md)
