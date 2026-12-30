# Trente secondes de mémoire

> `fb05f15` · _Reuse data read less than 30 seconds ago_
> mercredi 23 décembre 2026, 19:03 · 14 fichiers, +148 −14

## En bref

Chaque retour sur une page relançait ses requêtes, même lue deux secondes plus tôt. Les données restent maintenant valables **trente
secondes**.

Ce réglage tient en une ligne. Le vrai travail est ailleurs : plusieurs écrans comptaient, sans le dire, sur cette relecture
automatique.

```text
Changer d'avatar → page du profil → (avant) relecture, nouvel avatar
                                  → (après) rien… l'ancien avatar reste 30 s
```

## La règle qui en découle

Une action doit maintenant **annoncer** ce qu'elle a changé. Trois oublis étaient invisibles et sont corrigés ici :

| Action                           | Ce qu'elle annonce                                    |
| -------------------------------- | ----------------------------------------------------- |
| nouvel avatar (`AvatarForm.tsx`) | le compte                                             |
| profil modifié (`useMember.ts`)  | la fiche publique du membre                           |
| sujet ouvert (`useForum.ts`)     | les listes de sujets, qui affichent le nombre de vues |

## Les exceptions

### `useMailbox.ts`, `useContacts.ts`

La messagerie et les contacts ne gardent **rien**. Un compteur, relu toutes les trente secondes, peut annoncer un nouveau message. Cliquer
dessus et ne pas le voir dans la liste serait incompréhensible.

Le panier faisait déjà ce choix : il doit être exact.

### `queryClient.ts`

La valeur, et surtout la règle écrite à côté, pour le prochain écran.

## Les tests

| Test                            | Ce qu'il prouve                  |
| ------------------------------- | -------------------------------- |
| retour rapide                   | aucune requête, la donnée est là |
| retour tardif                   | la requête repart                |
| avatar, profil, vue d'un sujet  | chacun annonce son changement    |
| messagerie et contacts rouverts | deux lectures, pas une           |

## Le point faible

Rien ne vérifie qu'une **nouvelle** action annonce ce qu'elle change. Un oubli ne fera rougir aucun test ; il se verra comme une donnée en
retard d'une demi-minute. La règle est écrite, mais elle repose sur l'attention.

---

[← précédent](2026-12-23-1900-stop-retrying-requests-the-api-refused.md) · [index](README.md) · [suivant →](2026-12-23-1907-document-page-loading-error-pages-and-query-defaults.md)
