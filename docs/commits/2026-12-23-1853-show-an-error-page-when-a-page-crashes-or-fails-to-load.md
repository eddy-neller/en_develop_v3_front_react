# Une panne de page ne fait plus tomber le site

> `7e92498` · _Show an error page when a page crashes or fails to load_
> mercredi 23 décembre 2026, 18:53 · 7 fichiers, +474 −192

## En bref

Avant, une page qui plantait remplaçait **tout le site** par un écran technique en anglais. La musique s'arrêtait aussi.

Le cas n'est pas rare. Après une mise en ligne, un visiteur resté sur l'ancienne version demande un fichier qui n'existe plus.

```text
Avant   la page plante → tout le site disparaît
Après   la page plante → menu + « une erreur est survenue » + pied de page
```

## Fichier par fichier

### `src/routes.tsx`

L'idée centrale. Une route **sans adresse** est glissée entre la mise en page et les pages :

```text
MainLayout                      ← reste affiché
  └─ route sans adresse, avec errorElement   ← l'erreur s'arrête ici
       └─ toutes les pages
```

Une seconde protection, à la racine, couvre le cas où c'est la mise en page elle-même qui plante. Le diff est énorme, mais c'est surtout du
décalage : toutes les routes ont reculé d'un cran.

### `src/pages/RouteErrorPage.tsx` _(nouveau)_

Un message, un bouton pour recharger, un lien vers l'accueil. Le détail technique ne s'affiche qu'en développement.

### `locales/*/common.json`

**Pourquoi dans `common`**, et pas dans un fichier à part ? Parce que `common` est toujours déjà chargé. Un fichier à part pourrait
manquer lui aussi, au moment précis où l'on en a besoin.

### `src/components/layout/StatusPage.tsx` _(nouveau)_

Partagé avec la page 404, dont le titre devient au passage un vrai titre pour les lecteurs d'écran.

## Les tests

| Test                         | Ce qu'il prouve               |
| ---------------------------- | ----------------------------- |
| page qui plante              | le menu est toujours là       |
| page suivante                | l'erreur ne colle pas au site |
| fichier impossible à charger | le cas de la mise en ligne    |
| mise en page qui plante      | il reste une issue            |

---

[← précédent](2026-12-23-1833-remove-the-band-of-color-behind-the-jukebox-player.md) · [index](README.md) · [suivant →](2026-12-23-1856-load-every-page-on-demand.md)
