# La porte des pages réservées, réécrite

> `f31f7d7` · _Add RequireAuthOutlet to replace react-auth-kit's AuthOutlet_
> dimanche 20 décembre 2026, 18:02 · 2 fichiers, +77 −0

## En bref

Deuxième pièce du remplacement de `react-auth-kit`, une minute après la première. `RequireAuthOutlet` protège les pages réservées aux
membres : avec une session, la page s'affiche ; sans session, on va à la connexion.

Il copie volontairement l'ancien composant, y compris ses habitudes. Remplacer **et** changer en même temps rendrait tout problème
difficile à attribuer.

## Fichier par fichier

### `RequireAuthOutlet.tsx` _(nouveau)_

Le cœur tient en quelques lignes. La partie intéressante est celle qui oublie un jeton expiré :

```ts
useEffect(() => {
  if (!isAuthenticated && getAuthToken()) signOut();
}, [isAuthenticated]);
```

**Pourquoi dans un effet**, et pas directement ? Parce qu'effacer pendant l'affichage modifierait une donnée que d'autres composants
sont en train de lire. React l'interdit.

**Pourquoi l'ordre compte.** La mise en page générale (`MainLayout`) cherche elle aussi un jeton expiré, pour afficher « session
expirée ». Les effets des composants **enfants** passent en premier : ici, le jeton est déjà effacé quand elle regarde, donc aucun
message. C'était le comportement d'avant, conservé exprès.

## Les tests

| Test           | Ce qu'il prouve             |
| -------------- | --------------------------- |
| session valide | la page protégée s'affiche  |
| visiteur       | envoyé à la connexion       |
| jeton expiré   | oublié avant la redirection |

## Ce qui changera

Ce silence sera remis en question le soir même. Être renvoyé à la connexion sans explication est déroutant : `e664c5f` retire cet effet
et laisse `MainLayout` annoncer la session expirée.

---

[← précédent](2026-12-20-1801-add-an-auth-session-store-to-replace-react-auth-kit.md) · [index](README.md) · [suivant →](2026-12-20-1812-switch-the-app-from-react-auth-kit-to-the-session-store.md)
