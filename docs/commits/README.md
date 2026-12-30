# Commits expliqués — front_react

Un fichier par commit : le problème de départ, ce qui change fichier par fichier, ce que les tests
prouvent, et le piège à connaître. À lire dans l'ordre : beaucoup de commits s'appuient sur le précédent.

Chaque page décrit le code **au moment du commit**. Pour l'état actuel, le code et `AGENTS.md` font foi.

## Semaine du 28 décembre 2026

### Lundi 28 décembre 2026

| Heure | Commit                                                                                                                                                    | Ce qu'il change                                                          |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 16:01 | [Tester les appels à l'API de six modules](2026-12-28-1601-test-the-api-calls-of-the-six-uncovered-modules.md) `7c55917`                                  | Une adresse ou un contenu faux laissait toute la suite au vert.          |
| 16:03 | [Retirer un appel inutilisé et corriger le type de la connexion](2026-12-28-1603-remove-the-unused-refreshtoken-call-and-fix-the-login-type.md) `0d694d3` | « refreshToken » ne pouvait qu'échouer.                                  |
| 16:13 | [Prévoir le renouvellement de la session](2026-12-28-1613-plan-the-session-renewal-with-the-refresh-token.md) `ddc63f3`                                   | Un membre est déconnecté au bout de 15 minutes, même en pleine activité. |
| 16:38 | [Rétablir les fonctions espionnées avant chaque test](2026-12-28-1638-restore-the-spies-before-each-test.md) `7623819`                                    | Le résultat d'un test dépendait de l'ordre d'exécution.                  |
| 16:48 | [Montrer où une recherche de Testing Library échoue](2026-12-28-1648-show-where-a-testing-library-query-fails.md) `76a6e6b`                               | L'erreur ne donnait ni le fichier ni la ligne.                           |
| 16:51 | [Donner à chaque test de page son propre cache](2026-12-28-1651-give-each-page-test-its-own-query-cache.md) `50fea17`                                     | Un test pouvait lire les données chargées par le précédent.              |
| 17:13 | [Vérifier que toute page de membre est fermée aux visiteurs](2026-12-28-1713-check-that-every-member-page-is-closed-to-guests.md) `7740005`               | Retirer la protection de douze pages ne faisait échouer aucun test.      |
| 17:21 | [Retirer la copie inutilisée des fonctions de formatage](2026-12-28-1721-remove-the-unused-mock-of-the-formatters.md) `5502225`                           | Aucun test ne l'utilisait, mais il fallait la tenir à jour.              |
| 17:33 | [Contrôler les tests avec les règles de la communauté](2026-12-28-1733-lint-the-tests-with-the-community-rules.md) `642a722`                              | ESLint signale maintenant un test qui ne vérifie rien.                   |
| 17:37 | [Mesurer la couverture sur le code écrit, et fixer un minimum](2026-12-28-1737-measure-the-coverage-on-the-source-and-set-a-floor.md) `e5d731d`           | Le rapport annonçait 78 % des branches, il y en a 92 %.                  |
| 17:42 | [Tester l'ajout au panier](2026-12-28-1742-test-the-add-to-cart-action.md) `5777199`                                                                      | Le trajet du visiteur renvoyé vers la connexion n'était pas testé.       |
| 17:42 | [Tester le volume, l'avancement et la pause du jukebox](2026-12-28-1742-test-the-volume-progress-and-pause-of-the-jukebox.md) `a62d4a4`                   | Tests seulement.                                                         |
| 17:52 | [Retrouver le volume en réactivant le son](2026-12-28-1752-bring-the-volume-back-when-unmuting-the-jukebox.md) `1a59fb1`                                  | Après avoir glissé le volume à zéro, « Activer le son » restait muet.    |
| 18:27 | [Aligner les données de test et le type d'un compte sur l'API](2026-12-28-1827-align-the-fixtures-and-the-user-type-with-the-api.md) `3cb5ba4`            | Treize jeux de données décrivaient des réponses que l'API n'envoie pas.  |
| 18:27 | [Comparer les données de test au schéma de l'API](2026-12-28-1827-compare-the-test-fixtures-to-the-schema-of-the-api.md) `0470726`                        | Un champ renommé dans le back laissait la suite au vert.                 |
| 18:53 | [Expliquer la comparaison des données de test à l'API](2026-12-28-1853-document-how-the-fixtures-are-checked-against-the-api.md) `92f659b`                | Documentation : que faire quand ce contrôle échoue.                      |
| 19:16 | [Ne plus annoncer un compte après un changement de mot de passe](2026-12-28-1916-stop-announcing-a-user-after-a-password-change.md) `0704e51`             | La fonction promettait un compte et rendait « null ».                    |
| 19:23 | [Générer les types des réponses depuis le schéma de l'API](2026-12-28-1923-generate-the-response-types-from-the-api-schema.md) `cace306`                  | La copie du schéma sert aussi à écrire les types TypeScript.             |
| 19:23 | [Utiliser les types générés pour les réponses de l'API](2026-12-28-1923-use-the-generated-types-for-the-api-responses.md) `bd0cbfc`                       | Un champ renommé dans le back fait échouer le typage, là où il est lu.   |

### Mardi 29 décembre 2026

| Heure | Commit                                                                                                                    | Ce qu'il change                                                       |
| ----- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 13:13 | [Lancer la pipeline avant un merge, pas après](2026-12-29-1313-run-the-pipeline-before-a-merge-not-after-it.md) `9556c05` | Le commit qui arrive sur main a déjà été testé dans sa merge request. |
