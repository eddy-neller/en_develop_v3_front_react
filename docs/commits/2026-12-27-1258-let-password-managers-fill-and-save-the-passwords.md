# Laisser faire les gestionnaires de mots de passe

> `d7528a1` · _Let password managers fill and save the passwords_
> dimanche 27 décembre 2026, 12:58 · 10 fichiers, +64 −23

## En bref

L'inscription empêchait les gestionnaires de mots de passe de travailler, avec deux champs invisibles destinés à les tromper. Le résultat
va contre la sécurité : sans gestionnaire, on choisit un mot de passe court, ou le même que partout.

## Fichier par fichier

### `RegisterForm.tsx`

Les deux champs cachés disparaissent. Leur commentaire les appelait « honeypots » (pièges à robots), mais rien ne lisait leur contenu : ils
n'attrapaient personne.

**Le piège du bon identifiant.** Un gestionnaire enregistre le champ de texte placé juste avant le mot de passe. Ici, c'était le
**pseudo**, alors qu'on se connecte avec son **adresse e-mail**. Il pouvait donc enregistrer un identifiant inutilisable :

| Champ        | Indication     | Sens                        |
| ------------ | -------------- | --------------------------- |
| e-mail       | `username`     | ce avec quoi on se connecte |
| pseudo       | `nickname`     | un simple nom               |
| mot de passe | `new-password` | propose d'en créer un       |

### `EditPasswordForm.tsx`

L'actuel et le nouveau sont distingués. Sans cela, l'ancien mot de passe pouvait être proposé dans les trois champs.

### `LoginForm.tsx`

`current-password` : remplis avec celui que tu connais.

### `src/components/PasswordInput.tsx`

L'indication devient **obligatoire** dans le type du composant, avec deux valeurs possibles. Un nouveau formulaire qui l'oublie ne compile
pas. C'est plus sûr qu'une règle écrite dans une documentation.

## Les tests

Un même test sur les trois formulaires : `should tell password managers what each field holds`. Il lit l'indication de chaque champ.

Il ne prouve pas qu'un gestionnaire donné se comporte bien : chacun a ses habitudes. Je n'ai pas vu de vérification avec un vrai
gestionnaire dans ce commit.

---

[← précédent](2026-12-27-1250-link-the-field-hints-to-their-fields.md) · [index](README.md) · [suivant →](2026-12-27-1303-say-why-a-contact-action-was-refused.md)
