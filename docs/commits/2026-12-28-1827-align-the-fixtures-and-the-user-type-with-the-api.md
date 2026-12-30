# Aligner les données de test et le type d'un compte sur l'API

> `3cb5ba4` · _Align the fixtures and the user type with the API_
> lundi 28 décembre 2026, 18:27 · 19 fichiers, +73 −198 · sur `main`

## En bref

Les tests imitent l'API avec des réponses écrites à la main (des « fixtures »). Treize d'entre elles avaient des
champs en trop, ou il leur en manquait. Un test écrit sur une fausse réponse ne prouve rien sur la vraie.

## Fichier par fichier

### `src/features/User/types/user.ts`

Le type portait encore le profil de l'ancienne version : ville, passion, citation, compteurs de messages. Ces
champs vivent maintenant dans `service_community`. Il cachait aussi que le prénom, le nom et l'avatar peuvent
**manquer**.

### `src/features/User/components/UserAvatar.tsx`

Il accepte donc une adresse absente ou `null`.

### Les fixtures

| Module                       | Ce qui change                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| Boutique                     | la **liste** des catégories ne contient ni description ni sous-catégories ; le niveau y est toujours |
| Comptes                      | les champs de l'ancienne version disparaissent                                                       |
| Forum, livre d'or, portfolio | les champs toujours envoyés sont ajoutés                                                             |

## À retenir

Rien n'empêchait l'écart de revenir. C'est l'objet du commit suivant.

---

[← précédent](2026-12-28-1752-bring-the-volume-back-when-unmuting-the-jukebox.md) · [index](README.md) · [suivant →](2026-12-28-1827-compare-the-test-fixtures-to-the-schema-of-the-api.md)
