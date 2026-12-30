# Tester le volume, l'avancement et la pause du jukebox

> `a62d4a4` · _Test the volume, progress and pause of the jukebox_
> lundi 28 décembre 2026, 17:42 · 2 fichiers, +165 −4 · sur `main`

## Les tests

| Cas                     | Ce qu'il prouve                                                          |
| ----------------------- | ------------------------------------------------------------------------ |
| Avancement              | le curseur suit le morceau ; la durée du fichier remplace celle de l'API |
| Bouton « précédent »    | après quelques secondes, il revient au début ; sinon, au morceau d'avant |
| Lecture refusée         | le lecteur reste en pause quand le navigateur bloque le son              |
| Volume                  | il se règle, se coupe à zéro, et se retrouve à la réouverture            |
| Liste d'un seul morceau | elle recommence quand la répétition est active                           |
| Page                    | relancer la liste en cours la met en pause au lieu de la recommencer     |

Le commit suivant corrige un défaut du volume.

---

[← précédent](2026-12-28-1742-test-the-add-to-cart-action.md) · [index](README.md) · [suivant →](2026-12-28-1752-bring-the-volume-back-when-unmuting-the-jukebox.md)
