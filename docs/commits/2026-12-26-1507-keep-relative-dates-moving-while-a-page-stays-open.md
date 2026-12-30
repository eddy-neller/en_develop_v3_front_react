# « Il y a 2 minutes » avance enfin

> `e7a2d30` · _Keep relative dates moving while a page stays open_
> samedi 26 décembre 2026, 15:07 · 15 fichiers, +187 −28

## En bref

Une page laissée ouverte affichait « il y a 2 minutes » pendant une heure. L'heure était lue pendant l'affichage, et le compilateur de
React ne refait un calcul que si une donnée **connue de lui** change. L'heure qui passe n'en est pas une.

La solution : faire de l'heure une donnée comme les autres.

```text
horloge (un seul minuteur) → useNow() → toutes les dates de la page
```

## Fichier par fichier

### `src/lib/time/clockStore.ts` _(nouveau)_

L'horloge avance **à la minute**, pas à la seconde. C'est la précision du texte ; plus souvent, on redessinerait pour rien.

Elle se recale à chaque minute, au lieu d'attendre 60 secondes fixes. Un navigateur ralentit les onglets cachés : sans recalage, le retard
s'accumulerait. Et elle s'arrête quand plus aucune date n'est affichée.

### `src/lib/utils/helper.ts` : une protection par la signature

```ts
diffForHumans(date, now, locale);
```

`now` est **obligatoire**. C'est le meilleur choix du commit : le bug venait d'une lecture cachée de l'heure. Maintenant, l'oublier
empêche de compiler.

Un cas fin : `now` est le **début** de la minute. Un message posté à 12:00:50, lu à 12:00:55, serait « dans 50 secondes ». Une date de la
minute en cours est donc comptée comme présente.

### Les huit composants

Forum, livre d'or, messagerie, actualités : une ligne `const now = useNow()`, passée à la fonction.

## Les tests

| Test                              | Ce qu'il prouve                          |
| --------------------------------- | ---------------------------------------- |
| message affiché, une minute passe | « 2 minutes » devient « 3 minutes »      |
| deux lecteurs                     | un seul minuteur, arrêté avec le dernier |
| date de la minute en cours        | jamais annoncée comme future             |
| vraie date future                 | reste « dans 5 minutes »                 |

Le dernier garde le précédent honnête : ramener **toute** date future au présent aurait suffi à le faire passer.

---

[← précédent](2026-12-26-1500-read-the-survey-vote-status-through-an-external-store.md) · [index](README.md) · [suivant →](2026-12-26-1520-reduce-the-empty-screenshot-frame-on-a-portfolio-site-page.md)
