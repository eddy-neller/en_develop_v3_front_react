# Écrire la règle du mot de passe une seule fois

> `a4f50fd` · _Centralize Password Validation In Zod Schema_
> jeudi 23 juillet 2026, 03:09 · 15 fichiers, +29 −65 · sur `main`

## En bref

Trois fichiers avaient chacun leur règle, dont une différente. Le formulaire vérifie maintenant avec le schéma, en direct.

## Le changement

- Les adresses deviennent `/auth/login` et `/auth/token/refresh`, et `token` devient `accessToken`.
- L'avatar accepte 2 Mo et le format WebP.

---

[← précédent](2026-07-23-0308-merge-agent-guidelines-and-add-test-staged-script.md) · [index](README.md) · [suivant →](2026-09-02-0613-replace-local-env-file-with-distributable-defaults.md)
