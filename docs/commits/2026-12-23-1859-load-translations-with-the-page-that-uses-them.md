# Charger les textes avec la page

> `711f644` · _Load translations with the page that uses them_
> mercredi 23 décembre 2026, 18:59 · 6 fichiers, +149 −70

## En bref

Le site déclarait la liste de tous ses fichiers de textes, et la bibliothèque de traduction les chargeait **tous** au démarrage, en
français et en anglais. Un visiteur de l'accueil téléchargeait 56 fichiers, dont les textes du forum et du panier.

Il ne reste au démarrage que `common` et `navbar`, ceux de la mise en page, dans chaque langue.

## La conséquence : il faut savoir attendre

Un composant attend maintenant **vraiment** ses textes. React a besoin qu'on lui dise où s'arrête cette attente. Sans limite, c'est tout
le site qui disparaît le temps d'un chargement.

```text
MainLayout
  ├─ Header   [ limite : les liens du membre ]
  └─ page     [ limite : la page seule ]
```

## Fichier par fichier

### `src/i18n.ts`

La longue liste devient deux noms.

### `src/layouts/MainLayout.tsx`

Un indicateur de chargement à la place de la page. Le menu reste.

### `src/components/layout/Header.tsx`

Le cas le moins évident. À la connexion, le menu gagne des liens (panier, messagerie, contacts) avec leurs propres textes. On n'a pas
changé de page : rien d'autre n'annonce cette attente. Sans une limite à cet endroit, **tout le site** resterait figé sur son état
précédent.

### `src/setupTests.ts`

Les tests chargent tout d'avance, comme avant. Ils vérifient les écrans, pas le chargement.

## Les tests

| Test                                          | Ce qu'il prouve                   |
| --------------------------------------------- | --------------------------------- |
| textes de la page qui n'arrivent jamais       | le menu reste, avec un indicateur |
| textes des liens qui n'arrivent jamais        | la page reste                     |
| **chaque** fichier de textes peut être chargé | aucun oubli de déclaration        |
| mêmes fichiers en français et en anglais      | aucune langue incomplète          |

Le troisième remplace un avantage discret de l'ancienne liste. Un fichier mal déclaré se voyait dès le démarrage ; maintenant, il ne se
verrait qu'en ouvrant la bonne page.

---

[← précédent](2026-12-23-1856-load-every-page-on-demand.md) · [index](README.md) · [suivant →](2026-12-23-1900-stop-retrying-requests-the-api-refused.md)
