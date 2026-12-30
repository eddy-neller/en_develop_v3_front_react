# Vérifier un lien de réinitialisation, une seule fois

> `d60dda2` · _Check the password reset token with a query_
> samedi 26 décembre 2026, 16:30 · 5 fichiers, +131 −54

## En bref

Quand on ouvre le lien « nouveau mot de passe », la page demande à l'API si le lien est valable. Elle le faisait comme une **écriture**
lancée après l'affichage. Or une écriture n'est jamais réessayée. Une seconde sans réseau, et la page annonçait « lien invalide » alors
qu'il était bon.

L'API ne fait que lire ce lien, sans le consommer. C'est donc une **lecture**, avec ses nouveaux essais en cas de panne.

## Fichier par fichier

### `src/features/Auth/hooks/usePasswordResetToken.ts` _(nouveau)_

Trois réglages, chacun répond à un piège :

```ts
staleTime: "static",   // jamais relancée
gcTime: 0,             // oubliée en quittant la page
return true;           // une lecture doit rendre quelque chose
```

**Le premier est le plus important.** Une lecture ordinaire se relance quand on revient sur l'onglet. Ici, un lien expiré entre-temps
aurait **retiré le formulaire** pendant qu'on tape son mot de passe. Changer de langue, qui relance toutes les lectures du site, aurait eu
le même effet.

**Le deuxième** évite une fausse bonne nouvelle : le lien a pu servir depuis.

### `ResetPasswordPage.tsx`

L'effet au chargement disparaît, avec un état calculé à trois valeurs. Il reste deux questions simples : refusé ? en attente ? Le diff
paraît grand parce que les deux blocs ont échangé leur place.

### `queryKeys.ts`

Une nouvelle famille, `authKeys`, hors de tout compte : ces liens s'ouvrent sans être connecté.

## Les tests

| Test                      | Ce qu'il prouve                             |
| ------------------------- | ------------------------------------------- |
| lien valable, lien refusé | les deux issues                             |
| lien absent               | aucune requête                              |
| **changement de langue**  | une seule vérification, le formulaire reste |

## À savoir

La vérification peut réussir et l'envoi échouer ensuite, si le lien expire entre les deux. C'est normal : le dernier mot revient à l'API,
au moment du changement.

---

[← précédent](2026-12-26-1626-redirect-during-render-on-the-auth-success-pages.md) · [index](README.md) · [suivant →](2026-12-26-1643-reload-the-page-through-a-helper-the-tests-can-mock.md)
