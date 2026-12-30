# Ne plus annoncer un compte après un changement de mot de passe

> `0704e51` · _Stop announcing a user after a password change_
> lundi 28 décembre 2026, 19:16 · 3 fichiers, +9 −19 · sur `main`

## Le changement : `src/features/User/lib/api/user.ts`

L'API répond **204**, sans contenu, à un changement de mot de passe. La fonction annonçait pourtant
`Promise<User>`. Aucun code ne lisait encore ce résultat ; le premier qui l'aurait fait aurait planté.

Elle annonce maintenant `Promise<void>`. Les tests, qui simulaient un compte en réponse, simulent un 204.

---

[← précédent](2026-12-28-1853-document-how-the-fixtures-are-checked-against-the-api.md) · [index](README.md) · [suivant →](2026-12-28-1923-generate-the-response-types-from-the-api-schema.md)
