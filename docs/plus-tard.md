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
