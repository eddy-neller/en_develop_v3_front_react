# Les pages « c'est envoyé » étaient inaccessibles

> `e213711` · _Pass the email to the auth success pages in navigation state_
> dimanche 6 décembre 2026, 10:32 · 7 fichiers, +77 −26

## En bref

Après une inscription, la page « vérifiez votre boîte mail » doit afficher l'adresse. Un commit précédent (`aae7895`) avait changé la
**lecture** de cette adresse, sans changer l'**écriture** :

```text
Le formulaire écrit  → sessionStorage
La page lit          → l'état de navigation … rien → retour au formulaire
```

L'inscription avait bien eu lieu, mais la personne retombait sur un formulaire vide. Même chose pour « mot de passe oublié ».

## Fichier par fichier

### `RegisterForm.tsx`, `ResetPasswordRequestForm.tsx`

```ts
navigate("/register/success", { state: { email: variables.email } });
```

L'adresse voyage avec la navigation, là où la page la cherche. Elle reste attachée à cette page de l'historique, au lieu d'être posée dans
un espace que tout le site partage.

### `RegisterValidationPage.tsx`

Un indicateur que plus personne ne lisait est retiré.

## Les tests : pourquoi rien n'avait rougi

C'est la leçon de ce commit. Les tests existaient des **deux** côtés, et passaient :

- celui du formulaire vérifiait l'écriture dans `sessionStorage` ;
- celui de la page lui donnait l'adresse par l'état de navigation.

Chacun était cohérent avec lui-même. Aucun ne vérifiait qu'ils se comprenaient.

| Nouveau test                                                    | Ce qu'il prouve                               |
| --------------------------------------------------------------- | --------------------------------------------- |
| `should show the success page with the email after registering` | formulaire **puis** page, en un seul parcours |
| la même chose pour le mot de passe oublié                       | idem                                          |

## Ce qui n'a pas changé

Ouvrir directement la page de succès renvoie toujours au formulaire : sans adresse, elle n'a rien à dire.

---

[← précédent](2026-12-06-1019-document-render-time-state-adjustment-and-the-test-helpers.md) · [index](README.md) · [suivant →](2026-12-06-1032-document-lifting-shared-state-to-its-closest-common-owner.md)
