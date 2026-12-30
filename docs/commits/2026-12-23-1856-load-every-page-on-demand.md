# Ne charger que la page demandée

> `65911f6` · _Load every page on demand_
> mercredi 23 décembre 2026, 18:56 · 17 fichiers, +294 −272

## En bref

Pour lire l'accueil, le navigateur téléchargeait aussi le code de l'inscription, du profil, du catalogue… Environ la moitié des pages se
trouvait dans le fichier principal, l'autre était déjà chargée à la demande. Il n'y avait pas de raison à cette différence.

```text
Avant   fichier principal = le site + une moitié des pages
Après   fichier principal = le site + l'accueil     le reste arrive au clic
```

## Fichier par fichier

### `src/routes.tsx`

Une petite fonction remplace la même formule répétée à chaque ligne :

```ts
lazy: page(() => import("@/features/News/pages/NewsPage"));
```

**Deux exceptions, chacune avec sa raison :**

- **l'accueil** : c'est la première page vue. La charger à part ajouterait un aller-retour au pire moment ;
- **la page d'erreur** : elle s'affiche justement quand un fichier **ne se charge pas**. À la demande, elle risquerait de manquer elle
  aussi.

La seconde explique l'ordre des commits. Plus on charge de fichiers à la demande, plus il peut en manquer. La page d'erreur (`7e92498`) est
donc passée trois minutes avant.

### Les tests de pages

Une quinzaine de fichiers, un seul changement. Ils lisaient l'écran juste après l'affichage ; la page arrive maintenant un instant plus
tard. `getBy…` devient `await findBy…`, qui attend.

Un détail à surveiller dans ce genre de reprise : les vérifications d'**absence** (« ceci n'est pas affiché »). Faites trop tôt, elles
passent toujours, puisque rien n'est encore affiché.

## Ce qui n'a pas changé

Aucune adresse, aucun écran.

## Le revers

Chaque première visite d'une page demande un fichier de plus. Les traductions en ajoutaient encore une attente ensuite ; c'est `7c99541`
qui les fait partir ensemble.

---

[← précédent](2026-12-23-1853-show-an-error-page-when-a-page-crashes-or-fails-to-load.md) · [index](README.md) · [suivant →](2026-12-23-1859-load-translations-with-the-page-that-uses-them.md)
