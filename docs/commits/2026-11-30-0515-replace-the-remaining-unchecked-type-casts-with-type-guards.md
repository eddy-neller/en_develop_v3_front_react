# Vérifier au lieu d'affirmer un type

> `b0ac080` · _Replace the remaining unchecked type casts with type guards_
> lundi 30 novembre 2026, 05:15 · 17 fichiers, +286 −75 · sur `main`

## En bref

`as Role` dit à TypeScript « fais-moi confiance », sans rien vérifier.

`typeGuards.ts` _(nouveau)_ lit un champ seulement s'il est du bon type. Un rôle inconnu dans le jeton est ignoré.

---

[← précédent](2026-11-30-0422-align-the-git-workflow-with-the-php-backend.md) · [index](README.md) · [suivant →](2026-11-30-0515-run-the-type-check-as-its-own-ci-job.md)
