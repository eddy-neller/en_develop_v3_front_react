# Revenir sur une demande ignorée

> `e7dd0b7` · _List the ignored requests and let the member accept them_
> dimanche 27 décembre 2026, 13:05 · 12 fichiers, +98 −21

## En bref

Ignorer une demande de contact était sans retour, pour les deux personnes :

```text
Paul demande → Anna ignore → la demande disparaît chez Anna
Anna change d'avis → elle demande Paul → refusé : « une demande existe déjà »
```

Un clic trop rapide, et ces deux membres ne pouvaient plus jamais se lier. L'onglet « Demandes ignorées » rend la décision réversible.

## Fichier par fichier

### `types/contact.ts`, `utils/contactMember.ts`

Un quatrième onglet, `ignored`, gardé dans l'adresse (`?tab=ignored`). On peut donc le rouvrir ou s'y rendre par un lien.

### `useContacts.ts`

L'onglet réutilise la route des demandes **reçues**, avec un autre filtre : une demande ignorée est une demande reçue, dans un autre état.

### `ContactCard.tsx`

« Accepter » apparaît sur les demandes reçues et ignorées ; « Ignorer », seulement sur les reçues.

### Les textes

Le message affiché après avoir ignoré dit maintenant **où** retrouver la demande. Un retour possible que personne ne connaît ne servirait
à rien.

### `check-module/references/decisions.md`

L'ancienne décision (« une demande ignorée est une impasse ») est retirée. Laissée là, un prochain contrôle aurait signalé cet écran
comme une erreur.

## Les tests

| Test                                      | Ce qu'il prouve                                        |
| ----------------------------------------- | ------------------------------------------------------ |
| `should accept a request ignored earlier` | elle quitte l'onglet, et l'API reçoit la bonne réponse |
| chargement des demandes ignorées          | le bon filtre                                          |
| message après avoir ignoré                | il indique l'onglet                                    |

## Ce qui reste discret

L'auteur de la demande la voit toujours « en attente ». On ne lui dit pas qu'il a été ignoré.

## La dépendance

`service_community` doit accepter de répondre à une demande ignorée (`feat/contact-accept-ignored`). Sans cela, le bouton apparaît mais
l'API refuse.

---

[← précédent](2026-12-27-1303-say-why-a-contact-action-was-refused.md) · [index](README.md) · [suivant →](2026-12-27-1354-link-a-profile-to-the-request-its-member-already-sent.md)
