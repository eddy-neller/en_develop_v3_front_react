# Afficher ou cacher un mot de passe plus sûrement

> `76872ec` · _Use functional updates for password visibility toggles_
> dimanche 6 décembre 2026, 08:37 · 4 fichiers, +8 −8 · sur `main`

## Le changement

`setShow((prev) => !prev)` part toujours de la dernière valeur, même après deux clics très rapides.

---

[← précédent](2026-12-06-0757-compose-user-pages-from-pageshell-and-a-rolesection-card.md) · [index](README.md) · [suivant →](2026-12-06-0858-speed-up-ci-and-drop-duplicate-pipelines.md)
