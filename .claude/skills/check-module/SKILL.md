---
name: check-module
description: Contrôle un module du front React (dépôt en-develop-v3/react) de bout en bout et rend la liste de ses défauts, sans rien corriger — visite automatique de ses pages avec captures, tests, textes fr/en, puis ce qu'un robot ne voit pas (textes faux, mise en page bancale, états vides ou remplis, règles différentes entre le front et le back, fonctionnalités perdues depuis la v2). À utiliser dès que l'utilisateur demande de vérifier, tester, contrôler ou repasser sur un module ou une page (« check le Forum », « passe à Gallery », « teste la boutique », « il reste des défauts ? », « compare avec la v2 »), même sans nommer ce skill. Modules - guestbook, portfolio, partner, survey, gallery, jukebox, news, contact, mailbox, forum, contactform, auth, user, shop, accueil. Pas pour la sécurité de la session (skill check-auth), ni pour relire un diff (revue de code).
---

# Contrôler un module — front React

Ce skill répond à une question : **que verrait un utilisateur qui n'irait pas dans ce module ?**
Le script mesure ce qui se mesure ; le reste demande de regarder et de comparer. Il **constate et ne
corrige pas** : l'utilisateur choisit ensuite.

```
1. mesurer (script) → 2. regarder les captures → 3. passer par les états que la visite ne voit pas
→ 4. comparer avec le back → 5. comparer avec la v2 → 6. rendre la liste ⏸
```

`/check-module` sans argument : demander quel module. Plusieurs modules : un à la fois, en
s'arrêtant après chacun.

## 1. Mesurer

```bash
.claude/skills/check-module/scripts/check-module.sh <module> --out <scratchpad>/check-<module>
```

Une dizaine de secondes. Il lance en même temps la visite des pages du module (`e2e/README.md`), ses
tests unitaires et l'analyse de ses textes, puis affiche `bilan.md` : dossiers du module dans le
front, le back et la v2, défauts de la visite, tests en échec, textes à regarder, captures.

- Pile `back_php` absente : la visite échoue, le dire et proposer `make up`.
- Port occupé par un autre dossier (code 2) : celui d'une autre session peut-être. Ne pas l'arrêter,
  relancer avec `E2E_PORT=4310`.
- Les textes sont des **candidats** : vérifier chacun dans le code avant de le citer.

## 2. Regarder les captures

Les ouvrir **toutes** avec Read (`captures/`, trois par page : mobile en français, bureau en
français, bureau sombre en anglais), avec la section « À l'œil » de `references/grille.md`. La
visite prouve que rien ne déborde, pas que la page est bien présentée ni que ses textes sont vrais.

## 3. Les états que la visite ne voit pas

Elle ouvre chaque page une fois, telle qu'elle arrive. Il reste à voir, avec `/browse`, ce que la
grille liste sous « Les états » et « Les gestes » : catégorie choisie, panier rempli, dernière page,
liste vide, refus du back, retour après une action.

Règles pour ne rien abîmer :

- comptes de `.env.e2e` seulement, sans jamais afficher leurs identifiants ; 10 connexions par
  minute au plus : reprendre le jeton de `e2e/.auth/<rôle>.json`, écrit par la visite ;
- préférer une réponse simulée à une vraie écriture. Sinon, noter l'état avant, le remettre après
  par l'API, et vérifier qu'il est revenu ;
- le navigateur de `/browse` est commun à toutes les sessions : vérifier le port dans le script
  même (`location.port === "<port de la visite>" && …`), et retirer le jeton du stockage à la fin.

## 4. Comparer avec le back

Le service et le domaine sont dans le bilan. Lire dans `../back_php/<service>/src/` les
`Presentation/<Domaine>/Dto` (règles de validation), `…/ApiResource` et `…/Security` (qui a le
droit), et les comparer aux `schemas/`, `lib/api/`, `types/` et permissions du front. Section « Face
au back » de la grille. Un écart qui se corrige dans le back se signale comme tel.

## 5. Comparer avec la v2

Dossier `../../en_develop_v2/front_react/src/<v2>`, à lire sans le modifier. Faire la liste de ce
qu'un utilisateur pouvait y **faire** et y **voir**, et chercher chaque élément dans la v3. Un
module sans v2 (boutique) saute l'étape.

Puis **retirer ce qui est déjà tranché** : `references/decisions.md`, `docs/plus-tard.md` et la
mémoire du projet. Reproposer un point refusé fait perdre son temps à l'utilisateur.

## 6. Rendre la liste

Avant d'écrire : reproduire chaque défaut une fois (capture, commande ou ligne de code), et écarter
ce qui n'a pas pu l'être. En français courant, sans jargon :

```markdown
<Une phrase : l'état du module et le nombre de défauts.>

## Défauts

1. **<ce que l'utilisateur voit>** : <où, dans quel cas>. <Front ou back.>
   <du plus gênant au plus mineur ; ceux d'une même cause ensemble>

## Différences avec la v2

<seulement celles qui ne sont pas déjà tranchées ; « aucune » sinon>

## Pas vérifié

<ce qui n'a pas pu l'être, et pourquoi>

<Une recommandation, puis la question : lesquels corriger ?>
```

**S'arrêter là.** Aucun défaut : le dire, sans en chercher un pour remplir la liste.

## Après le choix de l'utilisateur

- Corriger sur une branche dédiée, un commit par point, puis relancer le script sur le module.
- Un point refusé : l'ajouter à `references/decisions.md` dans la même branche.
- **Un défaut qu'une machine aurait pu voir** : ajouter le contrôle à `e2e/pages/checks.ts` ou à
  `scripts/texts.mjs`, et prouver qu'il échoue sur le défaut. Sinon, une ligne dans la grille. C'est
  ainsi que le contrôle suivant trouve moins de choses.
- Un nouveau module : une ligne dans le tableau de `scripts/check-module.sh`.
