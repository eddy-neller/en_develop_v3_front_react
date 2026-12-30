# Tester l'ajout au panier

> `5777199` · _Test the add to cart action_
> lundi 28 décembre 2026, 17:42 · 1 fichier, +122 −0 · sur `main`

## Les tests : `useAddToCartAction.test.ts` _(nouveau)_

Le composant qui affiche le bouton remplace cette action par une fausse. Elle n'était donc exécutée par aucun test.

| Cas                    | Ce qu'il prouve                                                     |
| ---------------------- | ------------------------------------------------------------------- |
| Visiteur               | l'API n'est pas appelée ; il est envoyé à la connexion              |
| Retour après connexion | il revient sur la **même** liste                                    |
| Membre                 | un produit par défaut, ou la quantité choisie, sans quitter la page |
| Attente                | l'action signale qu'elle est en cours jusqu'à la réponse            |

---

[← précédent](2026-12-28-1737-measure-the-coverage-on-the-source-and-set-a-floor.md) · [index](README.md) · [suivant →](2026-12-28-1742-test-the-volume-progress-and-pause-of-the-jukebox.md)
