# Les droits suivent la session

> `d82295e` · _Derive the CASL ability from the session_
> dimanche 20 décembre 2026, 18:14 · 6 fichiers, +68 −184

## En bref

Les droits affichés (« bouton Supprimer visible ou non ») étaient calculés à la connexion, puis remis à jour **à la main** à deux
endroits : la connexion et la déconnexion. Oublier un troisième endroit aurait laissé des droits périmés.

```text
Avant   connexion → session, PUIS mise à jour des droits
Après   session change → droits recalculés, tout seuls
```

Le changement d'onglet est le cas qui n'avait jamais été couvert. Se connecter en administrateur dans un onglet laissait l'autre avec
les anciens droits.

## Fichier par fichier

### `AbilityContext.tsx`

Le calcul y était déjà : `useMemo` dépend de la personne connectée. Il ne servait à rien tant que la session ne prévenait pas. Ce
commit retire surtout le contournement.

### `useLogin.ts`

Il perd le décodage du jeton, qu'il ne gardait que pour calculer les droits. `signIn()` refuse déjà un jeton illisible. La connexion
devient : enregistrer, puis naviguer.

### `useLogout.ts`

Une ligne de moins : remettre les droits à zéro n'est plus son travail.

## Les tests

`AbilityContext.test.tsx` est nouveau, et teste enfin le **résultat** plutôt que l'appel :

| Test                       | Ce qu'il prouve                            |
| -------------------------- | ------------------------------------------ |
| visiteur                   | ne voit rien de réservé                    |
| connexion puis déconnexion | la zone membre apparaît, puis disparaît    |
| autre compte               | les nouveaux droits remplacent les anciens |

Les tests supprimés vérifiaient que `ability.update()` était appelée. Cet appel n'existe plus.

## À garder en tête

Ces droits ne servent qu'à l'affichage. Cacher un bouton n'est pas une protection : c'est l'API qui refuse.

---

[← précédent](2026-12-20-1812-switch-the-app-from-react-auth-kit-to-the-session-store.md) · [index](README.md) · [suivant →](2026-12-20-2022-document-the-session-store-that-replaces-react-auth-kit.md)
