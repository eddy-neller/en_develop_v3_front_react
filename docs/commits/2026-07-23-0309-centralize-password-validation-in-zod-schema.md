# Une seule règle de mot de passe, et une API qui a bougé

> `a4f50fd` · _Centralize Password Validation In Zod Schema_
> jeudi 23 juillet 2026, 03:09 · 15 fichiers, +29 −65

## En bref

Le titre n'annonce qu'un sujet, mais le commit en contient trois :

1. la règle du mot de passe est enfin écrite **à un seul endroit** ;
2. la connexion suit le nouveau service des comptes ;
3. l'avatar accepte des images plus grandes.

## La règle du mot de passe

Elle existait en quatre exemplaires, dont deux versions **différentes** :

| Écran                            | Ancienne règle                                                    |
| -------------------------------- | ----------------------------------------------------------------- |
| inscription, mot de passe oublié | une minuscule obligatoire, peu de caractères spéciaux acceptés    |
| changement de mot de passe       | pas de minuscule exigée, d'autres caractères spéciaux, 30 au plus |

Un mot de passe accepté à un endroit pouvait donc être refusé à l'autre.

### `src/lib/utils/form.ts`

La règle commune, `PASSWORD_REGEX`, y existait déjà ; elle reçoit un commentaire et devient la seule : de 8 à 30 caractères, une majuscule, un chiffre, un caractère spécial.

### `schemas/register.ts`, `schemas/passwordReset.ts`, `schemas/password.ts`

Les trois copies disparaissent. C'est la version du changement de mot de passe qui l'emporte : l'inscription n'exige donc plus de
minuscule, et refuse au-delà de 30 caractères.

### `EditPasswordForm.tsx`

Le formulaire surveillait lui-même deux règles (« différent de l'actuel », « confirmation identique ») avec deux effets React, en plus du
schéma. Deux endroits disaient la même chose. Il ne reste que le schéma, avec `mode: "onChange"` pour garder l'erreur pendant la
saisie.

## La connexion

### `lib/api/auth.ts`, `useLogin.ts`, `types/auth.ts`

`/login` devient `/auth/login`, et le jeton s'appelle `accessToken` au lieu de `token`. Les deux changements vont ensemble : l'un sans
l'autre, plus personne ne se connecte.

## L'avatar

### `schemas/avatar.ts`, `AvatarForm.tsx`

De 200 Ko à **2 Mo**, et le format WebP est accepté.

## Des textes en retard

L'aide affiche bien « 2MB max », mais le **message d'erreur** dit encore « 200KB », et ne cite pas WebP. Le premier point est corrigé, en
anglais, par `f3ec94a`.

## Les tests

Le test de connexion est adapté au nouveau nom du jeton. Je n'ai pas vu de test ajouté pour la règle commune.

---

[← précédent](2026-07-23-0308-merge-agent-guidelines-and-add-test-staged-script.md) · [index](README.md) · [suivant →](2026-09-02-0613-replace-local-env-file-with-distributable-defaults.md)
