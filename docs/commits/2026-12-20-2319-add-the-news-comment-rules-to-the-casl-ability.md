# Qui peut modifier un commentaire d'actualité

> `31a9b37` · _Add the news comment rules to the CASL ability_
> dimanche 20 décembre 2026, 23:19 · 2 fichiers, +52 −2

## En bref

Les écrans ont besoin de savoir s'ils affichent « Modifier » et « Supprimer ». Jusqu'ici, les droits du front étaient **par rôle** : un
membre peut, ou ne peut pas. Pour un commentaire, la réponse dépend aussi **du commentaire** : est-ce le mien ?

|                            | Créer | Modifier, supprimer |
| -------------------------- | ----- | ------------------- |
| membre                     | oui   | **les siens**       |
| modérateur, administrateur | oui   | tous                |

## Fichier par fichier

### `src/lib/utils/ability.ts`

```ts
can([Action.UPDATE, Action.DELETE], SubjectType.NEWS_COMMENT, {
  "member.userAccountId": user.id,
});
```

La condition compare l'auteur du commentaire à la personne connectée. Elle va chercher la valeur **dans** le commentaire, tel que l'API
le rend : les écrans n'ont rien à calculer.

Le code qui construit les droits transmettait déjà la personne connectée, mais aucune règle ne s'en servait. C'est la première.

`NewsCommentSubject` décrit la forme attendue. L'auteur peut être absent : c'est le cas d'un compte supprimé.

## Les tests

| Test                         | Ce qu'il prouve                            |
| ---------------------------- | ------------------------------------------ |
| le sien, celui d'un autre    | la condition fonctionne dans les deux sens |
| **auteur supprimé**          | un membre ne peut rien en faire            |
| modérateur et administrateur | tous les commentaires                      |

Le deuxième mérite l'attention. Une comparaison mal écrite pourrait trouver « rien » égal à « rien », et offrir le commentaire orphelin à
tout le monde.

## Ce que ce commit ne fait pas

Il ne protège rien. La règle existe déjà dans `service_community`, qui refusera la modification quoi qu'affiche l'écran. Ici, on évite
seulement de proposer un bouton qui échouera. Si la règle change là-bas, elle est à changer ici aussi : rien ne compare les deux.

---

[← précédent](2026-12-20-2316-upgrade-jsdom-to-31.md) · [index](README.md) · [suivant →](2026-12-20-2320-read-the-signed-in-members-community-profile.md)
