# Chantiers reportés

Ce qui a été décidé mais mis de côté : l'état actuel, la cible et par où commencer. Tenu par le skill
`/plus-tard`. Ne pas lancer un de ces chantiers sans demande explicite.

## Boutons Google, Facebook, Apple et promesses des pages de connexion

**Décidé le 2026-12-26, pas encore fait.** Les pages de connexion et d'inscription proposent
« Continuer avec Google / Facebook / Apple » : ces boutons n'ont aucune action, et `service_identity`
n'a pas de connexion par un compte tiers. À côté, des encarts affichent des chiffres et des labels
inventés, repris d'en_develop : « 99,98 % », « Compatible SOC2 », « Garantie de disponibilité ».

**La cible** : retirer les boutons sans effet et les affirmations que rien ne justifie.

**Le travail**, dans `src/features/Auth/` :

- `pages/LoginPage.tsx` et `pages/RegisterPage.tsx` : les trois boutons (`login.sso`, `sso`), leur
  séparateur « ou » et l'encart `stats` ;
- `pages/RegisterValidationSuccessPage.tsx` : le badge « 99.9% » et sa légende
  (`activationSuccess.trust`) ;
- à relire au passage : `login.why` (« Partagez les avantages de votre compte avec votre
  organisation »), `forgot.stats` et `forgot.success.security` (« Protection maximale ») ;
- les clés devenues inutiles, en français et en anglais (`i18n.test.ts` compare les deux langues),
  et les tests des pages.

**L'autre option** : brancher une vraie connexion par Google. C'est un chantier du back d'abord
(OAuth dans `service_identity`, rattachement à un compte existant) ; les boutons reviendraient avec.

**Par où commencer** : les boutons de `LoginPage`, le plus visible des deux défauts.

## Renouveler la session avec le refresh token

**Décidé le 2026-12-28, pas encore fait.** `service_identity` donne à la connexion un access token de
15 minutes (`jwt_ttl: 900`) et un refresh token de 30 jours (`jwt_refresh_ttl: P30D`). Le front garde
le premier et ignore le second : au bout de 15 minutes, même en pleine activité, le membre voit
« Session expirée » et doit se reconnecter.

**La cible** : la session se renouvelle sans que le membre le voie, et ne finit qu'à la déconnexion,
au refus du refresh token ou après 30 jours sans visite.

**À trancher en premier : où garder le refresh token.**

- **Cookie `HttpOnly`** (conseillé) : une faille XSS ne peut pas le lire. Il faut modifier le back.
- **`localStorage`**, comme `admin` : rien à changer au back, mais une faille XSS donne accès au
  compte pendant 30 jours au lieu de 15 minutes.

| Dépôt              | Travail                              |
| ------------------ | ------------------------------------ |
| `service_identity` | le cookie, si c'est l'option retenue |
| `front_react`      | le renouvellement et la déconnexion  |

Dans le back, pour le cookie :

- le poser à la connexion et au renouvellement, le lire sur `/auth/token/refresh`, l'effacer sur
  `/auth/token/invalidate` ;
- garder le refresh token dans le corps JSON pour `admin`, qui s'en sert ;
- `allow_credentials` dans `nelmio_cors.yaml` si l'API est sur une autre origine.

Dans le front :

- `src/lib/auth/authSession.ts` : renouveler un peu avant l'`exp` ; `clearExpiredSession()` ne doit
  plus oublier un jeton expiré au démarrage avant d'avoir essayé de le renouveler ;
- `src/lib/api/httpClient.ts` : sur un 401, renouveler puis rejouer la requête une seule fois, et ne
  déclencher `auth:logout` que si le renouvellement est refusé ;
- `src/layouts/MainLayout.tsx` : son contrôle du jeton expiré ne doit pas devancer le renouvellement ;
- `src/features/Auth/hooks/useLogout.ts` : appeler `/auth/token/invalidate` à la déconnexion voulue ;
- les tests de session (Vitest et `e2e/auth/`), puis `/check-auth`.

**Par où commencer** : lire `admin/src/providers/authTokens.ts` et `httpClient.ts`, qui font déjà tout
cela avec `localStorage`. Côté back, `docs/JWT_authentication.md` de `service_identity`.

**Les pièges** :

- le refresh token ne sert qu'une fois : deux renouvellements en même temps ferment la session. Il en
  faut un seul à la fois, dans l'onglet (file d'attente) et entre onglets (Web Locks) ;
- seul un 401 du renouvellement ferme la session, pas une erreur réseau, un 429 ou un 5xx ;
- `/auth/token/invalidate` demande un access token encore valide ;
- la passerelle limite le renouvellement à 20 par minute et 200 par heure et par adresse IP ;
- le corps attend `refreshToken`, pas `refresh_token` : l'ancienne fonction du front se trompait.
