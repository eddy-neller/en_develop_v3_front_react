# La même galerie pour tout le monde

> `dc5462e` · _Share the gallery and jukebox cache between readers_
> vendredi 25 décembre 2026, 21:47 · 11 fichiers, +60 −196

## En bref

La galerie et le jukebox étaient gardés en mémoire **une fois par compte**. La raison était bonne : un administrateur recevait en plus
l'auteur de chaque image. Avec une seule copie, un visiteur passant après lui sur le même ordinateur aurait vu cette information.

L'API ne la renvoie plus à personne. La précaution n'a plus d'objet :

```text
Avant   galerie / compte 12 / images     galerie / visiteur / images
Après   galerie / images
```

## Fichier par fichier

### `src/lib/utils/queryKeys.ts`

Le nom sous lequel chaque donnée est rangée. Le numéro de compte en disparaît.

### `useGallery.ts`, `useJukebox.ts`

Ils n'ont plus besoin de savoir qui est connecté.

### `useLogout.ts`

La déconnexion n'efface plus ces données. Elles restent justes pour la personne suivante.

### `types/gallery.ts`, `types/jukebox.ts`

Le champ `userAccountId` disparaît. Si un écran l'utilisait encore, le projet ne compilerait plus.

## Les tests

Quatre tests disparaissent, et cela mérite une explication. Ils prouvaient qu'un visiteur ne voyait pas ce qu'un administrateur avait lu,
et que la déconnexion l'effaçait.
Ce n'est pas la protection qui est retirée : c'est **le secret** qui n'existe plus.

| Ce qui reste                        | Ce qu'il prouve                                     |
| ----------------------------------- | --------------------------------------------------- |
| lecture d'une catégorie, d'une page | la donnée est rangée au bon endroit                 |
| le test de `2e46de5`                | toute donnée rangée par compte est toujours effacée |

Le second s'adapte tout seul. Il cherche les données qui dépendent d'un compte ; celles-ci n'en font plus partie.

## La condition

Ce commit n'est juste **que si** l'API déployée ne renvoie plus l'auteur. Dans l'ordre inverse, il ouvrirait la fuite que l'ancien
rangement empêchait.

---

[← précédent](2026-12-24-2047-remove-an-unused-survey-chart-label.md) · [index](README.md) · [suivant →](2026-12-26-1458-name-the-breadcrumb-in-the-language-of-the-page.md)
