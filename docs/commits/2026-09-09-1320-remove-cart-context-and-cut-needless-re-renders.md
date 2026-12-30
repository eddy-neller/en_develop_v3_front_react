# Moins de contextes, moins de travail inutile

> `d32fe4c` · _Remove cart context and cut needless re-renders_
> mercredi 9 septembre 2026, 13:20 · 26 fichiers, +521 −340

## En bref

Un « contexte » React partage une valeur avec toute l'application. Son défaut : quand la valeur change, **tous** ceux qui la lisent se
redessinent, même s'ils n'en utilisent qu'un bout.

```text
Changer de page dans le catalogue → tout le menu des catégories redessiné
Écrire le fil d'Ariane            → une vingtaine de pages réveillées
Ajouter UN produit au panier      → tous les boutons « ajouter » désactivés
```

Ce commit traite ces trois cas.

## Fichier par fichier

### `CartContext.tsx` _(supprimé)_

Il recopiait ce que React Query sait déjà faire : garder une donnée et la partager. `CartBadge`, `CartPage` et `useAddToCartAction`
lisent maintenant directement les hooks.

### `useCart.ts`

Toutes les écritures du panier portent la même étiquette, `cartKeys.all`. `useIsCartMutating()` peut ainsi répondre « une écriture est
en cours », quel que soit le composant qui l'a lancée. La page du panier s'en sert ; le catalogue, non : seul le bouton cliqué attend.

### `CartPage.tsx` : un piège

`isPending` devient `isLoading`. Une requête **désactivée** (visiteur non connecté) reste « en attente » pour toujours : la page aurait
tourné sans fin.

### `BreadcrumbContext.tsx`

Le contexte est coupé en deux : **écrire** le fil d'Ariane, et le **lire**. Les pages ne font qu'écrire ; seule la mise en page lit.

### `App.tsx`

Le routeur et la session sont créés hors du composant. Recréés à chaque affichage, ils remonteraient toute l'application.

### `lib/utils/helper.ts`

Construire un outil de formatage (`Intl`) coûte beaucoup plus que s'en servir. Il y en a un par langue et par devise, gardé en mémoire.
Une date illisible donne une chaîne vide. L'ancien `format.ts`, qui faisait double emploi, disparaît.

## Les tests

| Test                                         | Ce qu'il prouve                               |
| -------------------------------------------- | --------------------------------------------- |
| écriture en cours vue par un autre composant | l'étiquette commune fonctionne                |
| un seul outil par langue et devise           | la mémoire sert, sans mélanger euro et dollar |
| date illisible                               | une chaîne vide, pas une erreur               |

Deux anciens tests ne passaient que **grâce** aux affichages en trop. Ils sont corrigés.

## Une limite notée

`AGENTS.md` prévient que `useAbility()` ne suit pas un changement de droits. C'est la bibliothèque de session qui en est la cause ; ce
sera réglé en décembre (`c540b69`, `d82295e`).

---

[← précédent](2026-09-02-0636-load-mongodb-root-categories.md) · [index](README.md) · [suivant →](2026-11-30-0406-enforce-type-aware-linting-and-remove-unsafe-any-usages.md)
