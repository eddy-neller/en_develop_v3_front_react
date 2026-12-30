# Interdire de modifier ce qu'on reçoit

> `5310b24` · _Enforce read-only props with lint and readonly arrays_
> dimanche 6 décembre 2026, 07:40 · 8 fichiers, +52 −18 · sur `main`

## Le changement

ESLint refuse de réécrire un paramètre. Les listes reçues sont `readonly` : TypeScript refuse alors `push` et `sort`.

---

[← précédent](2026-12-02-0728-type-the-avatar-upload-response-as-avatarurl-only.md) · [index](README.md) · [suivant →](2026-12-06-0754-add-composable-page-and-auth-layout-containers.md)
