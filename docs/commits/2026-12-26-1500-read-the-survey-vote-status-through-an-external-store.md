# Se souvenir d'un vote, même entre deux onglets

> `6f7bead` · _Read the survey vote status through an external store_
> samedi 26 décembre 2026, 15:00 · 2 fichiers, +89 −11

## En bref

Le navigateur retient les sondages où l'on a voté. L'écran lisait cette information **pendant** l'affichage. Deux problèmes :

1. Le compilateur de React garde le premier résultat d'un calcul tant qu'aucune donnée connue ne change. Un vote fait dans un autre
   onglet lui était invisible.
2. Un navigateur qui interdit le stockage provoquait une erreur, et la carte entière disparaissait.

## Fichier par fichier

### `src/features/Survey/hooks/useVoteStatus.ts`

Le stockage du navigateur est une donnée **extérieure** à React. L'outil prévu pour cela, `useSyncExternalStore`, demande deux choses :
comment lire, et comment être prévenu.

```text
vote ici            → le module prévient lui-même
vote autre onglet   → l'événement « storage » du navigateur
```

Il faut les deux. Le navigateur n'envoie son événement **qu'aux autres** onglets, jamais à celui qui a écrit.

Si le stockage refuse le vote, il est gardé en mémoire le temps de la visite. C'est moins bien, mais la personne voit son vote compté.

## Les tests

| Test                      | Ce qu'il prouve                                            |
| ------------------------- | ---------------------------------------------------------- |
| vote dans un autre onglet | le formulaire laisse place au résultat                     |
| deux composants affichés  | ils changent ensemble                                      |
| lecture interdite         | « pas voté », sans planter                                 |
| écriture refusée          | le vote vaut pour la visite, et n'est pas dans le stockage |

## Ce que cette mémoire vaut

Elle évite de reproposer un vote, rien de plus. Vider son navigateur permet de revoter. La vraie limite est celle du serveur ; le code
rappelle que la passerelle en pose une en plus.

---

[← précédent](2026-12-26-1459-hide-the-spinner-of-a-busy-button-from-screen-readers.md) · [index](README.md) · [suivant →](2026-12-26-1507-keep-relative-dates-moving-while-a-page-stays-open.md)
