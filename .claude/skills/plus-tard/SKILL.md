---
name: plus-tard
description: Consigne un chantier décidé mais reporté du front React (dépôt en-develop-v3/react) — une section dans docs/plus-tard.md et une mémoire du projet — puis prépare sa livraison par /livrer. Liste aussi les chantiers en attente, et les solde une fois faits. À utiliser dès que l'utilisateur dit « note-le pour plus tard », « mets-le de côté », « on le fera plus tard », « ce sera pour après », « à faire à l'avenir », « reporte ce point », ou demande ce qui reste à faire plus tard, même sans nommer ce skill. Pas pour un TODO dans le code, ni pour un chantier du seul back PHP, qui a son propre /plus-tard.
---

# Plus tard — consigner un chantier reporté

Un chantier reporté doit pouvoir être repris des semaines plus tard **sans refaire l'analyse** : ce
qui a été décidé, pourquoi ce n'est pas fait maintenant, ce que ça coûte d'attendre, et par où
commencer. Il vit à deux endroits qui ne se recouvrent pas :

- **`docs/plus-tard.md`**, pour tout lecteur du dépôt, humain ou agent ;
- **la mémoire du projet**, pour que la prochaine session sache qu'il ne faut pas le lancer seule.

## Modes

| Invocation                                                                 | Effet                                         |
| -------------------------------------------------------------------------- | --------------------------------------------- |
| `/plus-tard <sujet>` (ou sans argument : le sujet dont on vient de parler) | Consigner un report.                          |
| `/plus-tard liste`                                                         | Lister les chantiers en attente, sans écrire. |
| `/plus-tard fait <sujet>`                                                  | Solder un chantier terminé.                   |

## Consigner un report

### 1. Cerner la décision

Depuis la conversation : le sujet, **la date du jour** (absolue, jamais « aujourd'hui »), la cible
retenue et les alternatives, pourquoi c'est reporté, ce qui a été mesuré, les pièges déjà payés. Un
point flou qui changerait la note (la cible n'a pas été tranchée) : poser **une** question. Sinon,
ne pas en poser.

Vérifier qu'un chantier proche n'est pas déjà consigné (`/plus-tard liste`) : le compléter plutôt
que d'en ouvrir un second. Une idée seulement évoquée n'est pas une décision : la proposer, ne pas
la consigner d'office.

### 2. Choisir où l'écrire

| Portée du chantier  | Note                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| le front seul       | une section `## <Sujet>` dans `docs/plus-tard.md`                                                      |
| le front et le back | la même section, avec un tableau `Dépôt \| Travail` ; proposer aussi une note côté back, sans la créer |
| le back seul        | pas ici : le `/plus-tard` de `back_php`                                                                |

Ne rien ajouter à `AGENTS.md` : il décrit le code tel qu'il est, pas ce qui est prévu. Un
commentaire dans le code n'est utile que là où un lecteur se demanderait pourquoi c'est écrit ainsi.

### 3. Le travail déjà commencé

Si des changements sur le sujet existent déjà (arbre de travail, branche, commits) : les lister, dire
ce qui reste utile en attendant et ce que le chantier rendra caduc, et **demander** avant de
supprimer quoi que ce soit.

### 4. Écrire la note

En français, pour un lecteur qui découvre le sujet : l'essentiel d'abord. Une quinzaine de lignes
suffisent le plus souvent. Vérifier dans le code chaque fichier, fonction ou route cité, et mesurer
plutôt que d'estimer. Dans l'ordre, en sautant ce qui ne s'applique pas :

1. **`**Décidé le <AAAA-MM-JJ>, pas encore fait.**`** puis l'état actuel et sa limite, avec un
   exemple concret ;
2. **la cible** ;
3. **le travail**, par fichier ou par dépôt ;
4. **les autres options**, et pourquoi elles n'ont pas été retenues ;
5. **quand ça devient nécessaire**, et par où commencer ;
6. **les pièges déjà payés**.

### 5. La mémoire

Un fichier `<sujet>-planned.md` dans le dossier mémoire du projet, de type `project` :

```markdown
---
name: <sujet>-planned
description: "<le chantier en une ligne> — décidé le <date>, reporté à plus tard par l'utilisateur"
metadata:
  type: project
---

Reporté par l'utilisateur le <date> : <le chantier, et ce qui reste vrai d'ici là>. Le plan est dans
`docs/plus-tard.md`, « <section> ».

**Why:** <pourquoi c'est reporté, avec les mots de l'utilisateur quand il les a donnés>.

**How to apply:** ne pas le lancer sans qu'il le demande. Le moment venu : <par où commencer>.
```

Puis une ligne dans `MEMORY.md` : `- [<Titre>](<sujet>-planned.md) — <accroche>`. La mémoire
**pointe** vers la note du dépôt, elle ne la recopie pas.

### 6. Committer, puis livrer sur demande

Un commit local sur la branche `chore/plan-<sujet>` partie de `origin/main`, sujet
`Plan <the work>` en anglais, corps qui dit l'état, la décision et pourquoi c'est reporté. S'arrêter
là : le push, la MR et le merge passent par `/livrer`, quand l'utilisateur le demande.

## Lister les chantiers en attente

Rassembler, sans rien écrire :

- les sections de `docs/plus-tard.md` ;
- les mémoires `*-planned.md`, et celles dont la description dit « deferred » ou « reporté ».

Rendre un tableau `Chantier | Décidé le | Où c'est écrit | Pourquoi reporté`. Signaler toute
incohérence : une mémoire sans note dans le dépôt, une note sans mémoire, un chantier noté « pas
encore fait » alors que le code montre qu'il l'est.

## Solder un chantier terminé

Dans la même livraison que le chantier, ou juste après :

- **la note** : supprimer sa section de `docs/plus-tard.md` ; un piège qui reste vrai va dans
  `AGENTS.md` ou dans un commentaire du code concerné ;
- **la mémoire** : supprimer le fichier, sa ligne dans `MEMORY.md` et les `[[liens]]` qui y menaient ;
- commit inclus dans la MR du chantier, ou `Record that <the work> is done`.

## Rendre compte

Ce qui a été écrit et où (fichier, section), la mémoire créée, et l'état de la livraison : commit
local à relire, MR ouverte, ou mergée.
