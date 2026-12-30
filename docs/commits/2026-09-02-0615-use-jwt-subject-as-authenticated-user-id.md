# Le jeton ne contient plus que l'essentiel

> `f3ec94a` · _Use JWT subject as authenticated user ID_
> mercredi 2 septembre 2026, 06:15 · 7 fichiers, +24 −29

## En bref

Le jeton de connexion n'est pas chiffré : n'importe qui peut lire son contenu. Le service des comptes a donc cessé d'y mettre le pseudo
et l'adresse. Ce commit adapte le front.

```text
Avant   { id, username, email, roles }
Après   { sub, roles }          « sub » est le nom standard de l'identifiant
```

## Fichier par fichier

### `types/auth.ts`, `types/user.ts`

Les types perdent `username` et `email`. C'est la meilleure protection : TypeScript refuse maintenant tout écran qui les chercherait
dans la session.

### `useLogin.ts`

L'identifiant est lu dans `sub`.

### `UserNav.tsx`

La conséquence visible : le menu affichait le pseudo, il ne montre plus qu'une **icône**. Aller chercher le pseudo à chaque page juste
pour ce menu aurait coûté une requête de plus.

L'étiquette lue par les lecteurs d'écran était le pseudo ; elle devient « Menu utilisateur ». Sans cela, le bouton n'aurait plus eu de
nom.

### `locales/en/user.json`

Le message d'erreur de l'avatar dit enfin 2 Mo, en anglais. Le français n'est pas touché ici.

## Les tests

| Test       | Ce qu'il prouve                                         |
| ---------- | ------------------------------------------------------- |
| `useLogin` | l'identifiant vient de `sub`                            |
| `UserNav`  | le bouton se trouve par son nom accessible, sans pseudo |

## Ce que ça change pour la suite

Une session ne dit plus que deux choses : **qui** (un identifiant) et **quels droits**. Tout le reste se demande à l'API. C'est ce qui
permettra de remplacer facilement la bibliothèque de session (`c540b69`).

---

[← précédent](2026-09-02-0613-replace-local-env-file-with-distributable-defaults.md) · [index](README.md) · [suivant →](2026-09-02-0616-correct-avatar-upload-size-validation-copy.md)
