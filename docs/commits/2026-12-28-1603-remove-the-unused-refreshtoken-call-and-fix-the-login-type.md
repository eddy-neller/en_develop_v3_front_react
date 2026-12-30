# Retirer un appel inutilisé et corriger le type de la connexion

> `0d694d3` · _Remove the unused refreshToken call and fix the login type_
> lundi 28 décembre 2026, 16:03 · 3 fichiers, +16 −19 · sur `main`

## En bref

La fonction `refreshToken` envoyait `refresh_token`, alors que l'API attend `refreshToken`. Elle ne pouvait
qu'échouer, et personne ne l'avait vu : rien ne l'appelait.

## Fichier par fichier

### `src/features/Auth/lib/api/auth.ts`

La fonction est supprimée.

### `src/features/Auth/types/auth.ts`

Le type portait la même faute de nom. Il décrit maintenant la vraie réponse, et s'appelle `LoginResponse`, d'après
son seul usage restant. Un commentaire dit que le front n'utilise que `accessToken`.

## À retenir

Conséquence visible : le front ne sait pas renouveler une session. Le commit suivant explique comment le faire.

---

[← précédent](2026-12-28-1601-test-the-api-calls-of-the-six-uncovered-modules.md) · [index](README.md) · [suivant →](2026-12-28-1613-plan-the-session-renewal-with-the-refresh-token.md)
