# Tester la connexion dans un vrai navigateur

> `34dfb1f` · _Add a Playwright end-to-end suite for the auth session_
> dimanche 20 décembre 2026, 21:06 · 17 fichiers, +775 −4

## En bref

Les tests habituels tournent dans un faux navigateur, avec une fausse API. Ils ne savent rien de plusieurs onglets, d'un vrai refus de
l'API ou de la barre d'adresse. Or la session vient d'être entièrement remplacée.

```text
npm run e2e → Vite (port 4300) → passerelle (20800) → service des comptes
      └─ un vrai Chromium
```

## Fichier par fichier

### `playwright.config.ts` _(nouveau)_

Un seul test à la fois : ils partagent les mêmes comptes. Chaque échec garde une trace rejouable.

### `e2e/auth.setup.ts` _(nouveau)_

Il passe en premier, vérifie que l'API répond, et enregistre une session par rôle. Les autres tests **repartent** de cette session. Ce
n'est pas qu'une question de vitesse : la passerelle n'accepte que dix connexions par minute.

### `e2e/support/fixtures.ts` _(nouveau)_

Les gestes communs. Si la limite est quand même atteinte, il attend le temps indiqué par le serveur, puis recommence.

### `e2e/auth/*.spec.ts` _(nouveaux)_

| Fichier       | Ce qu'il prouve                                                                              |
| ------------- | -------------------------------------------------------------------------------------------- |
| `session`     | la session survit à un rechargement ; la déconnexion efface tout                             |
| `guards`      | chaque page réservée renvoie à la connexion ; un visiteur ne déclenche **aucun** appel privé |
| `accounts`    | changer de compte change les droits ; deux onglets se suivent, deux navigateurs non          |
| `token-scope` | le jeton ne part que vers l'API, et n'apparaît ni dans l'adresse ni dans la page             |

### `.env.e2e.dist` _(nouveau)_

Un modèle **vide**. Les comptes sont dans un fichier ignoré par git.

## Des tests testés

Chaque protection a été retirée exprès. Sans la porte des pages réservées, huit tests échouent.

Le cas des onglets montre pourquoi c'est utile. Le second onglet se déconnectait bien… mais parce que sa propre requête était refusée,
pas parce qu'il suivait l'autre. Le test **coupe donc son API** : il ne lui reste que la synchronisation.

## Quand les lancer

Ni à chaque commit, ni dans la CI, qui n'a pas la pile. Il faut y penser avant de livrer un changement de connexion ou de routes.

---

[← précédent](2026-12-20-2045-guard-the-auth-invariants-with-unit-tests.md) · [index](README.md) · [suivant →](2026-12-20-2113-add-a-check-auth-skill-for-the-fronts-auth-security.md)
