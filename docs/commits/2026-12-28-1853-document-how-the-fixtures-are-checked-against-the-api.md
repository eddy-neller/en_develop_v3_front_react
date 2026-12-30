# Expliquer la comparaison des données de test à l'API

> `92f659b` · _Document how the fixtures are checked against the API_
> lundi 28 décembre 2026, 18:53 · 2 fichiers, +142 −0 · sur `main`

## Le changement : `docs/api-schema.md` _(nouveau)_

La page suit les situations du lecteur plutôt que le code : « `api:check` échoue », « `fixtures.test.ts` échoue »,
« j'ajoute une fixture », « je modifie une ressource côté back ».

La partie la plus utile est celle de ce que le contrôle **ne voit pas** : par exemple un prix qui passerait des euros
aux centimes. Le type reste un nombre, donc rien n'échoue.

`AGENTS.md` y renvoie.

---

[← précédent](2026-12-28-1827-compare-the-test-fixtures-to-the-schema-of-the-api.md) · [index](README.md) · [suivant →](2026-12-28-1916-stop-announcing-a-user-after-a-password-change.md)
