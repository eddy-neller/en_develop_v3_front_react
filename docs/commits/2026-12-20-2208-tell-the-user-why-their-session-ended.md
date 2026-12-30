# Dire pourquoi la session s'est terminée

> `e664c5f` · _Tell the user why their session ended_
> dimanche 20 décembre 2026, 22:08 · 21 fichiers, +464 −378

## En bref

Le site prévoyait d'expliquer une fin de session. Cela **n'avait jamais marché** : il attendait des codes d'erreur que le serveur
n'envoie pas. Chaque refus tombait dans le cas « inconnu », sans message.

L'idée de ce commit : la raison n'a pas besoin du serveur, le front la connaît déjà.

```text
401 reçu → le jeton que j'ai envoyé était-il périmé ?
             oui  → « Session expirée »
             non  → « Session invalide »
```

## Fichier par fichier

### `src/lib/api/httpClient.ts`

`endSessionOn401()` commence par une question : ce refus concerne-t-il **ma session actuelle** ?

```ts
if (!token || token !== getAuthToken()) return;
```

Une vieille requête peut revenir refusée alors qu'un autre compte vient de se connecter. Sans cette ligne, elle fermerait la nouvelle
session.

Une panne de réseau ne ferme plus rien : ne pas avoir de réponse ne dit rien de la session. Et un jeton à moins de 30 secondes de sa fin
compte comme expiré, car les horloges ne sont jamais parfaitement d'accord.

### `src/lib/auth/authSession.ts`

Un jeton expire sans que rien ne bouge dans le navigateur. Un **minuteur** prévient donc l'interface à l'heure exacte. Il est unique, et
s'arrête quand plus personne n'écoute. Sa durée est bornée, car `setTimeout` déborde au-delà de 24,8 jours.

### `src/layouts/MainLayout.tsx`

Il écoute les fins de session pendant toute la vie du site. Avant, l'écoute commençait à la **connexion** : après un simple rechargement
de page, plus personne n'écoutait.

### `RequireAuthOutlet.tsx`

Il n'efface plus le jeton expiré. Il laisse `MainLayout` le voir et l'annoncer.

### `errorCodes.ts` _(supprimé)_

Les codes que personne n'envoyait.

### `check-auth` (skill)

Le contrôle qui comparait ces codes avec le serveur n'a plus d'objet.

## Les tests

| Test                                     | Ce qu'il prouve                       |
| ---------------------------------------- | ------------------------------------- |
| jeton périmé, puis jeton refusé          | les deux messages                     |
| requête ancienne, session plus récente   | la nouvelle session reste             |
| panne de réseau                          | la session reste                      |
| dans un vrai navigateur, horloge avancée | le message arrive **sans aucun clic** |
| jeton expiré avant la visite             | silence                               |

## Une nuance voulue

Revenir sur le site le lendemain n'affiche rien. On annonce une session perdue **pendant** l'usage, pas une session oubliée la veille.

---

[← précédent](2026-12-20-2118-show-the-data-loading-spinner-fullscreen-on-every-page.md) · [index](README.md) · [suivant →](2026-12-20-2219-correct-the-logout-revocation-gap-in-check-auth.md)
