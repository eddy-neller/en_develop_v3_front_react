# Dire pourquoi la session s'est terminée

> `e664c5f` · _Tell the user why their session ended_
> dimanche 20 décembre 2026, 22:08 · 21 fichiers, +464 −378 · sur `main`

## En bref

Le site attendait des codes d'erreur que le serveur n'a jamais envoyés. Chaque refus fermait donc la session en silence.

Le site regarde maintenant le jeton qu'il avait envoyé : sa date est passée, « Session expirée » ; sinon, « Session invalide ».

## Fichier par fichier

- `httpClient.ts` : un refus ne ferme la session que si le jeton refusé est encore le jeton actuel. Un autre onglet a pu en
  changer entre-temps. Une panne de réseau ne déconnecte pas.
- `MainLayout.tsx` : écoute les fins de session pendant toute la visite. Avant, l'écoute ne commençait qu'après une connexion
  faite sans recharger la page.
- `RequireAuthOutlet.tsx` : ne fait plus que rediriger.

## À retenir

Une session qui expire page ouverte est vue sans attendre le prochain clic.

---

[← précédent](2026-12-20-2118-show-the-data-loading-spinner-fullscreen-on-every-page.md) · [index](README.md) · [suivant →](2026-12-20-2219-correct-the-logout-revocation-gap-in-check-auth.md)
