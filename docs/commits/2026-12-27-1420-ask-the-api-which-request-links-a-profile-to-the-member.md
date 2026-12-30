# Demander à l'API au lieu de fouiller la liste

> `7075cac` · _Ask the API which request links a profile to the member_
> dimanche 27 décembre 2026, 14:20 · 9 fichiers, +135 −91

## En bref

Sur le profil public de Paul, le bouton dépend de la relation : « Ajouter », « Répondre à sa demande », « Dans vos contacts ». Pour le
savoir, la page lisait les cent premiers contacts **et** les cent premières demandes, puis cherchait Paul dedans.

Un membre peut maintenant avoir 200 contacts. Le cent-unième aurait été affiché « Ajouter en contact »… alors qu'il l'est déjà.

```text
Avant   donne-moi 100 contacts + 100 demandes → je cherche
Après   y a-t-il quelque chose entre moi et Paul ? → une réponse
```

## Fichier par fichier

### `lib/api/contacts.ts`

`GET /community/contacts/with/{id}`, dans un sens comme dans l'autre. La réponse est une liste d'un élément, ou vide : « aucun lien »
n'est pas une erreur, et ne doit pas s'afficher en rouge.

### `useContacts.ts`

`findTab()` traduit la réponse en onglet. Une ligne mérite l'attention :

```ts
if (contact.requester.userAccountId !== memberId) return "sent";
return contact.state === "ignored" ? "ignored" : "received";
```

L'ordre compte. Si **j'ai** envoyé la demande, la réponse est « envoyée », sans regarder si elle a été ignorée. Inverser les deux lignes
révélerait à quelqu'un qu'on l'a ignoré.

### `ContactRequestLink.tsx`

Un quatrième cas apparaît, « Demande envoyée ». Avant, le site proposait d'ajouter quelqu'un qu'on avait **déjà** demandé, et l'API
refusait.

### `queryKeys.ts`

La réponse est rangée par compte, donc effacée à la déconnexion.

## Les tests

| Test                        | Ce qu'il prouve                                   |
| --------------------------- | ------------------------------------------------- |
| chaque situation du profil  | le bon bouton, vers le bon onglet                 |
| rien entre les deux membres | aucun onglet, donc « Ajouter »                    |
| **changement de compte**    | la réponse de l'un n'est jamais montrée à l'autre |

## La dépendance

La route est nouvelle dans `service_community`. Sans elle, le bouton propose d'ajouter le membre, comme si rien n'existait : moins juste,
mais pas en panne.

---

[← précédent](2026-12-27-1418-let-the-browser-fill-in-a-saved-address.md) · [index](README.md) · [suivant →](2026-12-27-1424-let-the-browser-fill-in-the-name-and-email-of-the-last-forms.md)
