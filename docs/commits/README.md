# Commits expliqués — front_react

Un fichier par commit : le problème de départ, ce qui change fichier par fichier, ce que les
tests prouvent, et le piège à connaître. À lire dans l'ordre : beaucoup de commits s'appuient sur le précédent.

Chaque page décrit le code **au moment du commit**. Pour l'état actuel, le code et `AGENTS.md` font foi.

| Mois                              | Commits |
| --------------------------------- | ------- |
| [Avril 2026](#avril-2026)         | 3       |
| [Mai 2026](#mai-2026)             | 2       |
| [Juin 2026](#juin-2026)           | 3       |
| [Juillet 2026](#juillet-2026)     | 2       |
| [Septembre 2026](#septembre-2026) | 7       |
| [Novembre 2026](#novembre-2026)   | 6       |
| [Décembre 2026](#décembre-2026)   | 382     |

## Avril 2026

### Mardi 21 avril 2026

| Heure | Commit                                                       | Ce qu'il change                                   |
| ----- | ------------------------------------------------------------ | ------------------------------------------------- |
| 22:24 | [Créer le site](2026-04-21-2224-initial-commit.md) `0831f43` | Le premier commit, avec les comptes utilisateurs. |

### Mardi 28 avril 2026

| Heure | Commit                                                                               | Ce qu'il change                        |
| ----- | ------------------------------------------------------------------------------------ | -------------------------------------- |
| 03:29 | [Écrire les premiers vrais tests](2026-04-28-0329-set-up-initial-tests.md) `aae7895` | Formulaires, menus et pages de compte. |

### Mercredi 29 avril 2026

| Heure | Commit                                                                                  | Ce qu'il change             |
| ----- | --------------------------------------------------------------------------------------- | --------------------------- |
| 23:46 | [Ajouter les consignes du dépôt](2026-04-29-2346-add-ai-agent-config-file.md) `9810283` | `AGENTS.md` et `CLAUDE.md`. |

## Mai 2026

### Mercredi 13 mai 2026

| Heure | Commit                                                                   | Ce qu'il change         |
| ----- | ------------------------------------------------------------------------ | ----------------------- |
| 02:28 | [Ajouter le catalogue](2026-05-13-0228-set-up-shop-catalog.md) `1646888` | Catégories et produits. |

### Mardi 19 mai 2026

| Heure | Commit                                                                          | Ce qu'il change             |
| ----- | ------------------------------------------------------------------------------- | --------------------------- |
| 01:53 | [Ajouter les adresses du client](2026-05-19-0153-set-up-addresses.md) `e8ef629` | Créer, modifier, supprimer. |

## Juin 2026

### Dimanche 7 juin 2026

| Heure | Commit                                                                                                    | Ce qu'il change             |
| ----- | --------------------------------------------------------------------------------------------------------- | --------------------------- |
| 14:23 | [Choisir une adresse par défaut](2026-06-07-1423-set-up-default-address-for-customers.md) `d2c7f8f`       | Un bouton sur chaque carte. |
| 16:14 | [Expliquer la limite de cinq adresses](2026-06-07-1614-set-up-customer-addresses-limitation.md) `47b97d0` | Le serveur répondait 409.   |

### Vendredi 12 juin 2026

| Heure | Commit                                                        | Ce qu'il change                               |
| ----- | ------------------------------------------------------------- | --------------------------------------------- |
| 18:53 | [Ajouter le panier](2026-06-12-1853-set-up-cart.md) `5127703` | Une page, une pastille, un choix de quantité. |

## Juillet 2026

### Jeudi 23 juillet 2026

| Heure | Commit                                                                                                                               | Ce qu'il change                                                                                 |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| 03:08 | [Réunir les consignes en un seul fichier](2026-07-23-0308-merge-agent-guidelines-and-add-test-staged-script.md) `bad0a4e`            | `AGENTS.md`.                                                                                    |
| 03:09 | [Une seule règle de mot de passe, et une API qui a bougé](2026-07-23-0309-centralize-password-validation-in-zod-schema.md) `a4f50fd` | Quatre copies de la règle deviennent une, et le front suit les nouvelles adresses de connexion. |

## Septembre 2026

### Mercredi 2 septembre 2026

| Heure | Commit                                                                                                             | Ce qu'il change                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 06:13 | [Remplacer `.env` par un modèle](2026-09-02-0613-replace-local-env-file-with-distributable-defaults.md) `c599003`  | `.env.dist`.                                                                                  |
| 06:15 | [Le jeton ne contient plus que l'essentiel](2026-09-02-0615-use-jwt-subject-as-authenticated-user-id.md) `f3ec94a` | L'identifiant vient de `sub`, et ni le pseudo ni l'adresse e-mail ne sont plus dans le jeton. |
| 06:16 | [Corriger la limite d'avatar en français](2026-09-02-0616-correct-avatar-upload-size-validation-copy.md) `46b4730` | 2 Mo, et non 200 Ko.                                                                          |
| 06:17 | [Garder la valeur du panier entre deux affichages](2026-09-02-0617-memoize-cart-context-value.md) `09c6bf1`        | Moins de travail pour la page.                                                                |
| 06:17 | [Tester le panier et le catalogue](2026-09-02-0617-expand-cart-and-catalog-test-coverage.md) `06368f1`             | Six cas pour le panier.                                                                       |
| 06:36 | [Demander les catégories racines](2026-09-02-0636-load-mongodb-root-categories.md) `32f95ac`                       | `root=true`.                                                                                  |

### Mercredi 9 septembre 2026

| Heure | Commit                                                                                                                       | Ce qu'il change                                                                                                   |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 13:20 | [Moins de contextes, moins de travail inutile](2026-09-09-1320-remove-cart-context-and-cut-needless-re-renders.md) `d32fe4c` | Le panier perd son contexte, et les écrans ne se redessinent plus pour des changements qui ne les concernent pas. |

## Novembre 2026

### Lundi 30 novembre 2026

| Heure | Commit                                                                                                                          | Ce qu'il change                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 04:06 | [Interdire le type `any`](2026-11-30-0406-enforce-type-aware-linting-and-remove-unsafe-any-usages.md) `49ff4b2`                 | Il désactive les vérifications de TypeScript. |
| 04:22 | [Suivre la même méthode Git que le serveur](2026-11-30-0422-align-the-git-workflow-with-the-php-backend.md) `e2ea584`           | Documentation seulement.                      |
| 05:15 | [Vérifier au lieu d'affirmer un type](2026-11-30-0515-replace-the-remaining-unchecked-type-casts-with-type-guards.md) `b0ac080` | Les derniers `as`.                            |
| 05:15 | [Vérifier les types dans un job à part](2026-11-30-0515-run-the-type-check-as-its-own-ci-job.md) `7b37822`                      | En même temps que le style.                   |
| 05:40 | [Donner aux tests leur propre adresse d'API](2026-11-30-0540-set-the-test-api-url-and-type-the-vite-env-variables.md) `859148b` | Ils lisaient le `.env` du poste.              |
| 05:50 | [Remplir `VITE_API_URL` dans le modèle](2026-11-30-0550-default-vite-api-url-to-api-in-the-env-template.md) `d9a0282`           | Vide, rien ne marchait.                       |

## Décembre 2026

### Mardi 1er décembre 2026

| Heure | Commit                                                                                                                                     | Ce qu'il change                      |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| 19:48 | [Décrire les objets avec `interface`](2026-12-01-1948-use-interfaces-for-object-type-declarations.md) `ef31e2c`                            | Une règle d'écriture.                |
| 19:57 | [Nommer les derniers objets](2026-12-01-1957-name-remaining-object-types-with-interfaces.md) `0f371a2`                                     | Même règle.                          |
| 20:19 | [Traduire des titres de tests en anglais](2026-12-01-2019-translate-spinner-and-paginate-test-titles-to-english.md) `ed79c58`              | Comme les autres.                    |
| 20:37 | [Étendre une `interface` au lieu de la recopier](2026-12-01-2037-extend-interfaces-and-keep-payloads-apart-from-domain-types.md) `de654ea` | `ShopCategory` répétait deux champs. |

### Mercredi 2 décembre 2026

| Heure | Commit                                                                                                                         | Ce qu'il change             |
| ----- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| 07:28 | [Décrire la vraie réponse d'un envoi d'avatar](2026-12-02-0728-type-the-avatar-upload-response-as-avatarurl-only.md) `fed0ec3` | Une adresse, pas un compte. |

### Dimanche 6 décembre 2026

| Heure | Commit                                                                                                                                        | Ce qu'il change                                                                |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 07:40 | [Interdire de modifier ce qu'on reçoit](2026-12-06-0740-enforce-read-only-props-with-lint-and-readonly-arrays.md) `5310b24`                   | Un composant ne touche pas à ses propriétés.                                   |
| 07:54 | [Créer des cadres de page](2026-12-06-0754-add-composable-page-and-auth-layout-containers.md) `61f269c`                                       | Pour ne plus les recopier.                                                     |
| 07:55 | [Utiliser ces cadres dans les pages de compte](2026-12-06-0755-compose-auth-pages-from-the-layout-containers.md) `3c92f26`                    | 319 lignes en moins.                                                           |
| 07:57 | [Faire de même dans l'espace membre](2026-12-06-0757-compose-user-pages-from-pageshell-and-a-rolesection-card.md) `bcc96b0`                   | Et sur le tableau de bord.                                                     |
| 08:37 | [Afficher ou cacher un mot de passe plus sûrement](2026-12-06-0837-use-functional-updates-for-password-visibility-toggles.md) `76872ec`       | Huit boutons.                                                                  |
| 08:58 | [Accélérer la CI](2026-12-06-0858-speed-up-ci-and-drop-duplicate-pipelines.md) `4017e56`                                                      | Et supprimer les doublons.                                                     |
| 09:06 | [Écrire la règle sur l'état en lecture seule](2026-12-06-0906-document-read-only-state-and-the-updater-form.md) `8ff20c6`                     | Documentation seulement.                                                       |
| 09:12 | [Écrire la règle sur les cadres partagés](2026-12-06-0912-document-composition-over-copy-and-the-layout-containers.md) `088f6f6`              | Documentation seulement.                                                       |
| 09:12 | [Utiliser `PageShell` pour À propos et Contact](2026-12-06-0912-render-about-and-contact-pages-inside-pageshell.md) `173918e`                 | Aucun effet visible.                                                           |
| 09:14 | [Grouper les petits nettoyages](2026-12-06-0914-batch-unrelated-cleanup-commits-on-one-chore-cleanup-branch.md) `25eafa7`                     | Une seule branche.                                                             |
| 09:17 | [Partager l'en-tête des pages publiques](2026-12-06-0917-extract-pageheader-from-the-about-and-contact-pages.md) `41b03f7`                    | Titre et phrase d'accroche.                                                    |
| 09:28 | [Réparer le menu après un changement de langue](2026-12-06-0928-derive-categorymenu-roots-instead-of-copying-them-into-state.md) `8c92f12`    | Une catégorie ouverte restait vide.                                            |
| 09:29 | [Calculer l'état d'un lien reçu par e-mail](2026-12-06-0929-derive-the-token-status-from-the-url-and-the-check-mutation.md) `1e40166`         | Au lieu de le recopier.                                                        |
| 09:30 | [Lire la réussite d'un envoi à sa source](2026-12-06-0930-read-form-success-from-the-mutation-instead-of-copying-it.md) `2764ad3`             | Deux copies en moins.                                                          |
| 09:32 | [Calculer l'erreur « mots de passe différents »](2026-12-06-0932-derive-the-password-mismatch-error-instead-of-syncing-it.md) `3a5feec`       | Au lieu de la synchroniser.                                                    |
| 09:33 | [Retenir quelle adresse on modifie, pas sa copie](2026-12-06-0933-keep-the-edited-address-id-not-a-copy-of-the-address.md) `1c6fd21`          | Elle pouvait être périmée.                                                     |
| 09:34 | [Écrire la règle : calculer plutôt que copier](2026-12-06-0934-document-deriving-values-instead-of-copying-them-into-state.md) `6ffa0ce`      | Documentation seulement.                                                       |
| 09:42 | [Remettre la quantité à 1 pour un autre produit](2026-12-06-0942-reset-the-product-quantity-when-another-product-is-opened.md) `ae5529c`      | Elle suivait d'un produit à l'autre.                                           |
| 09:44 | [Fermer le menu de connexion en changeant de page](2026-12-06-0944-close-authnav-on-page-change-during-render-not-in-an-effect.md) `5be3710`  | Il restait ouvert un instant.                                                  |
| 09:44 | [Ranger les données d'un test dans un fichier](2026-12-06-0944-move-categorymenu-test-child-categories-to-a-fixture.md) `d3d74f3`             | Aucun effet.                                                                   |
| 10:18 | [Corriger les outils de test](2026-12-06-1018-keep-providers-on-rerender-in-the-component-render-helpers.md) `6618430`                        | Redessiner un composant perdait son entourage.                                 |
| 10:19 | [Écrire deux règles sur l'état](2026-12-06-1019-document-render-time-state-adjustment-and-the-test-helpers.md) `f95fed0`                      | Documentation seulement.                                                       |
| 10:32 | [Les pages « c'est envoyé » étaient inaccessibles](2026-12-06-1032-pass-the-email-to-the-auth-success-pages-in-navigation-state.md) `e213711` | Une page cherchait l'adresse à un endroit, le formulaire la rangeait ailleurs. |
| 10:32 | [Écrire où ranger un état partagé](2026-12-06-1032-document-lifting-shared-state-to-its-closest-common-owner.md) `0ce9b51`                    | Documentation seulement.                                                       |
| 10:40 | [Donner la catégorie choisie au menu](2026-12-06-1040-pass-the-category-selection-down-to-categorymenu-as-props.md) `a814403`                 | Il allait la chercher lui-même.                                                |
| 10:41 | [Écrire le sens des données](2026-12-06-1041-document-one-way-data-flow-between-owners-and-children.md) `bff8058`                             | Documentation seulement.                                                       |
| 10:53 | [Déplacer un type près de son contexte](2026-12-06-1053-move-categorycontextvalue-into-catalogcontext.md) `6b3ba8d`                           | Aucun effet.                                                                   |

### Samedi 12 décembre 2026

| Heure | Commit                                                                                                                               | Ce qu'il change          |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| 04:54 | [Écrire toutes les petites fonctions de la même façon](2026-12-12-0454-write-helper-functions-as-const-arrow-functions.md) `b9d3fc8` | Dix-huit converties.     |
| 04:55 | [Écrire quand utiliser chaque forme de fonction](2026-12-12-0455-document-when-to-use-arrow-or-classic-functions.md) `83623fb`       | Documentation seulement. |

### Dimanche 13 décembre 2026

| Heure | Commit                                                                                                                         | Ce qu'il change                            |
| ----- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| 07:27 | [Versionner le contrôle avant commit](2026-12-13-0727-track-the-husky-pre-commit-hook.md) `2edb723`                            | Un clone neuf n'en avait pas.              |
| 07:28 | [Passer la CI à Node 24](2026-12-13-0728-run-ci-on-node-24-and-pin-it-in-nvmrc.md) `ea80a7b`                                   | La version 20 n'est plus maintenue.        |
| 07:28 | [Versionner les skills du projet](2026-12-13-0728-track-project-skills-under-claude-skills.md) `7473bb7`                       | `.claude/skills/`.                         |
| 07:29 | [Ajouter la mise à jour mensuelle](2026-12-13-0729-add-monthly-update-skill.md) `9c06cf7`                                      | Un skill, `/monthly-update`.               |
| 07:51 | [Mettre à jour les dépendances de décembre](2026-12-13-0751-update-project-20261213.md) `17cb208`                              | Zéro faille connue, contre 39.             |
| 07:53 | [Passer `jest-dom` à la version 7](2026-12-13-0753-upgrade-testing-library-jest-dom-to-v7.md) `e5b7281`                        | La 6.10 a été retirée par ses auteurs.     |
| 07:57 | [Éviter les versions retirées](2026-12-13-0757-handle-deprecated-versions-in-monthly-update-skill.md) `b36ca3e`                | Dans la mise à jour mensuelle.             |
| 08:19 | [Noter les grandes versions en attente](2026-12-13-0819-record-pending-major-upgrades-for-monthly-update.md) `3ee4010`         | Vingt-quatre.                              |
| 08:28 | [Renommer une option des tests](2026-12-13-0828-rename-renderhooktest-option-to-usehook.md) `c085138`                          | `hook` devient `useHook`.                  |
| 08:28 | [Déclarer ce qu'un effet utilise](2026-12-13-0828-declare-mutate-in-token-check-effect-dependencies.md) `f2fe381`              | Deux pages de lien reçu par e-mail.        |
| 08:29 | [Activer les règles des hooks](2026-12-13-0829-enable-react-hooks-lint-rules.md) `477597b`                                     | L'outil était installé, mais éteint.       |
| 08:30 | [Comparer chaque branche à `main` dans la CI](2026-12-13-0830-compare-branch-pipelines-to-main-for-changes-rules.md) `47628b1` | Une branche de documentation lançait tout. |
| 12:45 | [Faire l'inventaire de ce qu'il faut reprendre](2026-12-13-1245-add-the-community-features-migration-inventory.md) `e7a2cd0`   | Depuis l'ancien site.                      |

### Lundi 14 décembre 2026

| Heure | Commit                                                                                                                                     | Ce qu'il change                         |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| 14:39 | [Retirer d'anciens styles](2026-12-14-1439-remove-dead-bootstrap-era-scss.md) `6c9bf31`                                                    | Plus aucun composant ne s'en servait.   |
| 14:45 | [Aider l'outil shadcn à trouver les dossiers](2026-12-14-1445-declare-the-alias-in-tsconfig-json-for-the-shadcn-cli.md) `989f3ce`          | Il écrivait au mauvais endroit.         |
| 14:46 | [Ajouter dix composants d'interface](2026-12-14-1446-add-shadcn-primitives-for-the-en-develop-migration.md) `5000bbd`                      | Pour remplacer ceux de Bootstrap.       |
| 14:49 | [Ajouter trois couleurs](2026-12-14-1449-add-success-warning-and-info-variants-to-badge-and-alert.md) `55a8dbd`                            | Succès, avertissement, information.     |
| 15:04 | [Rendre le faux lien des tests plus fidèle](2026-12-14-1504-make-the-router-mock-link-forward-refs-and-run-onclick-first.md) `5d0b620`     | Un panneau ne se fermait pas.           |
| 15:04 | [Donner à l'en-tête l'allure de l'ancien site](2026-12-14-1504-restyle-the-header-as-the-dark-e-n-develop-navbar.md) `b3474f7`             | Sombre, avec des icônes.                |
| 15:11 | [Renommer le site E.N Develop](2026-12-14-1511-rename-the-site-from-e-n-shop-to-e-n-develop.md) `a5d9134`                                  | La boutique devient une partie du site. |
| 15:11 | [Nommer le lien « Boutique »](2026-12-14-1511-label-the-shop-link-shop-boutique-in-the-navigation.md) `85d1c4c`                            | Et non plus « Produits ».               |
| 15:12 | [Renommer la clé où est rangée la session](2026-12-14-1512-rename-the-auth-storage-key-to-auth-en-develop.md) `3e15cb2`                    | `_auth_en_develop`.                     |
| 15:13 | [Renommer le projet](2026-12-14-1513-rename-the-project-to-e-n-develop-react.md) `b982868`                                                 | `en_develop_front_react`.               |
| 15:27 | [Refaire la page d'accueil](2026-12-14-1527-rebuild-the-home-page-with-the-en-develop-contents.md) `03a3a11`                               | Avec les textes de l'ancien site.       |
| 15:28 | [Changer le pied de page](2026-12-14-1528-replace-the-shop-tagline-in-the-footer-and-default-meta.md) `3fc58b5`                            | Projet de formation, depuis 2006.       |
| 15:28 | [Ne plus parler de boutique dans la documentation](2026-12-14-1528-drop-the-e-commerce-wording-from-the-readme-and-agents-md.md) `2d9d0aa` | Deux fichiers.                          |
| 15:32 | [Partager le découpage en paragraphes](2026-12-14-1532-extract-the-paragraph-split-into-a-textparagraphs-component.md) `72b0ea1`           | `TextParagraphs`.                       |
| 15:33 | [Raconter l'histoire du site](2026-12-14-1533-rewrite-the-about-page-with-the-e-n-develop-story.md) `86c18a4`                              | La page « À propos ».                   |
| 15:36 | [Donner un titre à la page 404](2026-12-14-1536-add-the-missing-page-title-of-the-404-page.md) `62fbc4a`                                   | L'onglet affichait une clé brute.       |
| 15:37 | [Traduire « Accueil » dans le fil d'Ariane](2026-12-14-1537-translate-the-home-link-of-the-breadcrumb.md) `31d1878`                        | Il restait en anglais.                  |
| 15:53 | [Partager la lecture du nombre de pages](2026-12-14-1553-share-the-pagination-header-reader-across-features.md) `9d9e59c`                  | La boutique l'avait pour elle.          |
| 15:54 | [Reprendre le livre d'or](2026-12-14-1554-port-the-guestbook-from-en-develop.md) `a5670b4`                                                 | Le premier module.                      |
| 16:07 | [Reprendre le portfolio](2026-12-14-1607-port-the-portfolio-from-en-develop.md) `018567c`                                                  | `/portfolio`.                           |
| 16:08 | [Placer la boutique après les modules](2026-12-14-1608-move-the-shop-after-the-modules-in-the-navbar-and-home-page.md) `fb087b2`           | Menu et accueil.                        |

### Vendredi 18 décembre 2026

| Heure | Commit                                                                                                                                      | Ce qu'il change                                            |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 16:38 | [Quitter une page ne déconnecte plus](2026-12-18-1638-preserve-the-session-when-an-api-request-is-canceled.md) `d2e0b76`                    | Une requête annulée était prise pour une perte de session. |
| 16:50 | [Partager le cadre d'une fiche](2026-12-18-1650-share-the-community-detail-card-layout.md) `896f95f`                                        | Portfolio, puis partenaires.                               |
| 16:51 | [Préparer les échanges pour les partenaires](2026-12-18-1651-add-the-partner-api-client-and-account-scoped-queries.md) `0ed29cb`            | Lire, proposer, compter un clic.                           |
| 16:51 | [Reprendre les partenaires](2026-12-18-1651-port-the-partner-pages-and-proposal-preview.md) `382aacd`                                       | Liste, fiche, proposition.                                 |
| 16:52 | [Noter les partenaires comme repris](2026-12-18-1652-record-the-partner-frontend-migration.md) `dc53a23`                                    | Documentation seulement.                                   |
| 16:53 | [Exiger la fidélité à l'ancien site](2026-12-18-1653-require-migrations-to-keep-the-old-modules-behavior.md) `58604f9`                      | Une règle de reprise.                                      |
| 17:01 | [Ne pas montrer une image absente](2026-12-18-1701-hide-the-partner-image-block-when-there-is-no-image.md) `16bbef3`                        | Sur la fiche d'un partenaire.                              |
| 17:02 | [Montrer l'adresse du site d'un partenaire](2026-12-18-1702-show-the-partner-website-address-on-its-detail.md) `ecab538`                    | Aussi dans l'aperçu.                                       |
| 17:02 | [Expliquer de nouveau le classement des partenaires](2026-12-18-1702-restore-the-partner-ranking-explanation-on-the-list-page.md) `af1a943` | Le texte avait été perdu.                                  |
| 17:03 | [Rappeler qu'un membre peut proposer un partenaire](2026-12-18-1703-list-partner-proposals-among-the-member-dashboard-perks.md) `eb3e3b7`   | Sur son tableau de bord.                                   |
| 17:04 | [Remplir les rangées de partenaires](2026-12-18-1704-keep-full-rows-in-the-partner-grid.md) `d82179c`                                       | Trois colonnes au plus.                                    |
| 17:11 | [Rendre visible un lien de connexion](2026-12-18-1711-style-the-login-link-of-the-add-item-invitation.md) `f2ffb66`                         | Il ressemblait à du texte.                                 |
| 17:14 | [Dire qu'une description est obligatoire](2026-12-18-1714-say-the-english-partner-description-is-required-when-empty.md) `499c4ed`          | Et non « au moins 2 caractères ».                          |
| 18:30 | [Ajouter un composant de graphique](2026-12-18-1830-add-the-shadcn-chart-primitive-for-the-survey-results.md) `1d24a4e`                     | Pour les sondages.                                         |
| 18:38 | [Séparer un nom de sa valeur dans une bulle](2026-12-18-1838-keep-a-gap-between-the-label-and-value-of-a-chart-tooltip.md) `40bf70f`        | Ils se touchaient.                                         |
| 18:39 | [Reprendre les sondages](2026-12-18-1839-port-the-survey-module-from-en-develop.md) `2e341b8`                                               | `/survey`.                                                 |
| 19:02 | [Ajouter un skill de livraison](2026-12-18-1902-add-the-livrer-skill-to-ship-front-changes.md) `6701ddc`                                    | `/livrer`.                                                 |
| 19:18 | [Corriger ce skill](2026-12-18-1918-fix-livrer-reading-a-rate-limited-api-as-no-pipeline.md) `6d13077`                                      | GitLab refusait trop d'appels.                             |

### Samedi 19 décembre 2026

| Heure | Commit                                                                                                                                   | Ce qu'il change                    |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 09:59 | [Donner une taille aux graphiques dans les tests](2026-12-19-0959-give-the-recharts-container-a-size-in-jsdom-tests.md) `60df1cf`        | Un avertissement à chaque test.    |
| 10:19 | [Ignorer le dossier de gstack](2026-12-19-1019-ignore-the-gstack-working-folder.md) `f877c1e`                                            | Un outil du poste.                 |
| 10:20 | [Retirer une exception devenue inutile](2026-12-19-1020-drop-the-gstack-exception-from-the-livrer-skill.md) `60ceaf5`                    | Suite de `f877c1e`.                |
| 14:50 | [Ne plus filtrer des avertissements disparus](2026-12-19-1450-drop-the-recharts-warning-filter-from-the-livrer-skill.md) `c1b2c86`       | Suite de `60df1cf`.                |
| 15:38 | [Rendre le menu des catégories commun](2026-12-19-1538-make-categorymenu-generic-over-the-category-type.md) `fa7fcae`                    | Il ne connaissait que la boutique. |
| 15:43 | [Reprendre la galerie](2026-12-19-1543-port-the-gallery-module-from-en-develop.md) `23d0628`                                             | `/gallery`.                        |
| 16:13 | [Partager le cadre des modules à catégories](2026-12-19-1613-extract-the-category-page-frames-shared-with-the-jukebox.md) `ab07cec`      | Galerie et jukebox.                |
| 16:18 | [Reprendre le jukebox](2026-12-19-1618-port-the-jukebox-module-from-en-develop.md) `a682dc3`                                             | `/jukebox`.                        |
| 16:40 | [Montrer ce que contient une catégorie fermée](2026-12-19-1640-show-subcategory-and-branch-song-counts-in-the-jukebox-menu.md) `0c1e926` | Dans le menu du jukebox.           |

### Dimanche 20 décembre 2026

| Heure | Commit                                                                                                                               | Ce qu'il change                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| 15:29 | [Faire de même pour la galerie](2026-12-20-1529-show-subcategory-and-branch-image-counts-in-the-gallery-menu.md) `cb4ea83`           | Mêmes pastilles.                                                                                               |
| 16:46 | [Retirer `react-select`](2026-12-20-1646-remove-the-unused-react-select-dependency.md) `01dcc24`                                     | Personne ne l'utilisait.                                                                                       |
| 16:47 | [N'utiliser qu'un seul jeu d'icônes](2026-12-20-1647-replace-react-icons-with-lucide-icons.md) `9c55e7b`                             | `lucide`.                                                                                                      |
| 16:49 | [Retirer Sass](2026-12-20-1649-move-the-last-sass-styles-to-tailwind-and-drop-sass.md) `0e306a4`                                     | Il ne restait que le menu.                                                                                     |
| 16:54 | [Utiliser `react-router` directement](2026-12-20-1654-import-from-react-router-instead-of-react-router-dom.md) `5f28f2a`             | L'autre paquet ne faisait que le relayer.                                                                      |
| 16:55 | [Mettre à jour les grandes versions en attente](2026-12-20-1655-update-the-pending-majors-after-the-dependency-cleanup.md) `ee816c3` | Documentation seulement.                                                                                       |
| 17:19 | [Passer à Tailwind 4](2026-12-20-1719-upgrade-tailwind-css-to-v4-with-the-official-tool.md) `7dafc1e`                                | Avec l'outil officiel.                                                                                         |
| 17:20 | [Construire Tailwind avec Vite](2026-12-20-1720-build-tailwind-with-its-vite-plugin-instead-of-postcss.md) `9a36e03`                 | Au lieu de PostCSS.                                                                                            |
| 17:22 | [Ranger les couleurs à la façon de Tailwind 4](2026-12-20-1722-move-the-shadcn-theme-to-the-tailwind-4-layout.md) `df1b827`          | Selon le guide de shadcn.                                                                                      |
| 17:27 | [Retrouver les espaces d'avant](2026-12-20-1727-keep-the-v3-spacing-where-space-y-met-child-margins.md) `375921e`                    | Tailwind 4 les calcule autrement.                                                                              |
| 17:28 | [Remettre la main sur les boutons](2026-12-20-1728-restore-the-pointer-cursor-on-buttons.md) `4ab8b1e`                               | Tailwind 4 l'avait retirée.                                                                                    |
| 17:31 | [Décrire Tailwind 4](2026-12-20-1731-document-the-tailwind-4-setup.md) `659960e`                                                     | Documentation seulement.                                                                                       |
| 18:01 | [Une session écrite dans le projet](2026-12-20-1801-add-an-auth-session-store-to-replace-react-auth-kit.md) `c540b69`                | Un petit module lit le jeton et prévient les écrans quand la session change, même dans un autre onglet.        |
| 18:02 | [La porte des pages réservées, réécrite](2026-12-20-1802-add-requireauthoutlet-to-replace-react-auth-kits-authoutlet.md) `f31f7d7`   | Sans session valide, retour à la page de connexion ; le comportement est le même qu'avant.                     |
| 18:12 | [Le site quitte sa bibliothèque de session](2026-12-20-1812-switch-the-app-from-react-auth-kit-to-the-session-store.md) `a7ecb2b`    | Tous les écrans lisent la nouvelle session ; deux comportements changent, volontairement.                      |
| 18:14 | [Les droits suivent la session](2026-12-20-1814-derive-the-casl-ability-from-the-session.md) `d82295e`                               | Plus besoin de mettre à jour les droits à la main à chaque connexion.                                          |
| 20:22 | [Décrire la nouvelle session](2026-12-20-2022-document-the-session-store-that-replaces-react-auth-kit.md) `ff5dacb`                  | Documentation seulement.                                                                                       |
| 20:45 | [Trois règles de sécurité gardées par des tests](2026-12-20-2045-guard-the-auth-invariants-with-unit-tests.md) `2e46de5`             | Le jeton ne part que vers l'API, on ne quitte pas le site après connexion, et rien ne survit à la déconnexion. |
| 21:06 | [Tester la connexion dans un vrai navigateur](2026-12-20-2106-add-a-playwright-end-to-end-suite-for-the-auth-session.md) `34dfb1f`   | Playwright ouvre Chromium, avec la vraie API, pour ce que les tests rapides ne peuvent pas voir.               |
| 21:13 | [Ajouter un contrôle de sécurité de la connexion](2026-12-20-2113-add-a-check-auth-skill-for-the-fronts-auth-security.md) `2bdc813`  | `/check-auth`.                                                                                                 |
| 21:18 | [Afficher l'attente en plein écran partout](2026-12-20-2118-show-the-data-loading-spinner-fullscreen-on-every-page.md) `b82d165`     | Quatorze composants.                                                                                           |
| 22:08 | [Dire pourquoi la session s'est terminée](2026-12-20-2208-tell-the-user-why-their-session-ended.md) `e664c5f`                        | « Session expirée » ou « session invalide », au lieu d'un retour muet à la connexion.                          |
| 22:19 | [Corriger une limite mal décrite](2026-12-20-2219-correct-the-logout-revocation-gap-in-check-auth.md) `19ded56`                      | Dans `/check-auth`.                                                                                            |
| 22:23 | [Expliquer un refus de connexion](2026-12-20-2223-explain-why-a-sign-in-was-refused.md) `c5983e0`                                    | Tout devenait « Identifiants invalides ».                                                                      |
| 22:38 | [Mettre à jour `react-helmet-async`](2026-12-20-2238-upgrade-react-helmet-async-to-3-2.md) `6a8d061`                                 | L'ancienne version refusait React 19.                                                                          |
| 22:46 | [Passer à React 19](2026-12-20-2246-upgrade-to-react-19.md) `c70fc5b`                                                                | Aucun code à changer.                                                                                          |
| 22:47 | [Mettre à jour les règles des hooks](2026-12-20-2247-upgrade-eslint-plugin-react-hooks-to-7.md) `f1c539c`                            | Trois endroits signalés.                                                                                       |
| 23:07 | [Passer à React Router 8](2026-12-20-2307-upgrade-to-react-router-8.md) `b355477`                                                    | Aucun code à changer.                                                                                          |
| 23:12 | [Mettre à jour `@hookform/resolvers`](2026-12-20-2312-upgrade-hookform-resolvers-to-7.md) `5b09a27`                                  | Le lien entre formulaires et schémas.                                                                          |
| 23:14 | [Passer à Vitest 5](2026-12-20-2314-upgrade-vitest-to-5-and-jest-dom-to-8.md) `f481127`                                              | Avec `jest-dom` 8.                                                                                             |
| 23:16 | [Passer à jsdom 31](2026-12-20-2316-upgrade-jsdom-to-31.md) `83ca802`                                                                | Le faux navigateur des tests.                                                                                  |
| 23:19 | [Qui peut modifier un commentaire d'actualité](2026-12-20-2319-add-the-news-comment-rules-to-the-casl-ability.md) `31a9b37`          | L'auteur corrige les siens, un modérateur corrige tous.                                                        |
| 23:20 | [Lire le profil communautaire du membre](2026-12-20-2320-read-the-signed-in-members-community-profile.md) `94714d8`                  | Pseudo, citation, signature.                                                                                   |
| 23:28 | [Reprendre les actualités](2026-12-20-2328-add-the-news-module-articles-and-their-comments.md) `d71ed97`                             | Articles et commentaires.                                                                                      |
| 23:33 | [Ouvrir le formulaire sans attendre le profil](2026-12-20-2333-open-the-comment-form-without-waiting-for-the-profile.md) `79dbee6`   | Il restait bloqué plusieurs secondes.                                                                          |
| 23:33 | [Ne pas appeler « ancien membre » un nouveau](2026-12-20-2333-name-a-member-whose-profile-has-not-arrived-yet.md) `27c5b02`          | Son pseudo n'était pas encore arrivé.                                                                          |
| 23:34 | [Montrer les dernières actualités à l'accueil](2026-12-20-2334-show-the-latest-news-on-the-home-page.md) `3a20243`                   | Trois articles.                                                                                                |
| 23:35 | [Noter les actualités comme reprises](2026-12-20-2335-record-the-news-migration-in-the-docs.md) `4300097`                            | Documentation seulement.                                                                                       |

### Lundi 21 décembre 2026

| Heure | Commit                                                                                                                              | Ce qu'il change                                   |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 09:34 | [Mettre à jour les outils de traduction](2026-12-21-0934-upgrade-i18next-to-27-and-react-i18next-to-18.md) `b07ada1`                | i18next 27.                                       |
| 09:55 | [Passer à CASL 7](2026-12-21-0955-upgrade-casl-to-7.md) `8b24553`                                                                   | L'outil qui gère les droits.                      |
| 11:03 | [Passer à Vite 8](2026-12-21-1103-upgrade-vite-to-8-and-plugin-react-to-6.md) `53b59c2`                                             | L'outil qui construit le site.                    |
| 11:03 | [Écrire autrement le dossier courant](2026-12-21-1103-use-import-meta-dirname-in-the-vite-and-vitest-configs.md) `23db0bb`          | Dans deux configurations.                         |
| 11:31 | [Passer à TypeScript 6](2026-12-21-1131-upgrade-typescript-to-6-0.md) `b221635`                                                     | `~6.0.3`.                                         |
| 13:25 | [Dessiner le menu des catégories soi-même](2026-12-21-1325-render-the-category-tree-without-react-dnd.md) `eae8b3f`                 | Il utilisait un outil de glisser-déposer.         |
| 13:25 | [Tester l'accès au formulaire de commentaire](2026-12-21-1325-check-the-news-comment-routes-in-the-e2e-guards.md) `2cc32f3`         | Dans le vrai navigateur.                          |
| 14:53 | [Corriger les versions dans la documentation](2026-12-21-1453-bring-the-stack-versions-in-the-docs-up-to-date.md) `c04a660`         | Elles dataient d'avant les mises à jour.          |
| 15:08 | [Aligner les types sur Node 24](2026-12-21-1508-align-types-node-with-node-24.md) `04a3024`                                         | Ils décrivaient la version 25.                    |
| 15:49 | [Laisser trois secondes aux tests](2026-12-21-1549-wait-3-s-in-testing-librarys-async-queries.md) `7dd2c3b`                         | Ils échouaient quand la machine était chargée.    |
| 16:00 | [Retirer les cartes de l'accueil](2026-12-21-1600-remove-the-module-cards-from-the-home-page.md) `b7cc94e`                          | À la demande.                                     |
| 16:14 | [Ne lister que les partenaires publiés](2026-12-21-1614-list-only-published-partners.md) `36d6ae9`                                  | Même pour un administrateur.                      |
| 16:15 | [Passer à recharts 3](2026-12-21-1615-upgrade-recharts-to-3.md) `1b16eb8`                                                           | Les graphiques.                                   |
| 16:35 | [Placer les actualités après les partenaires](2026-12-21-1635-move-news-after-partners-in-the-modules-menu.md) `218f51c`            | Dans le menu.                                     |
| 16:52 | [Régénérer les composants d'interface](2026-12-21-1652-regenerate-shadcn-ui-components-for-react-19.md) `6da2258`                   | Pour React 19.                                    |
| 16:53 | [Ajuster les espaces des cartes](2026-12-21-1653-adapt-cards-and-mobile-menu-to-the-new-shadcn-spacing.md) `44bb53f`                | Ils s'additionnaient.                             |
| 17:00 | [Préparer les couleurs du mode sombre](2026-12-21-1700-add-dark-theme-tokens.md) `ce090bb`                                          | Et éviter un flash blanc.                         |
| 17:03 | [Ajouter le bouton jour / nuit](2026-12-21-1703-add-a-day-night-toggle-to-the-navbar.md) `c43e057`                                  | Dans la barre du haut.                            |
| 17:04 | [Suivre le thème dans les cadres de page](2026-12-21-1704-use-theme-tokens-in-shared-layout-components.md) `928dc24`                | Au lieu de gris fixes.                            |
| 17:06 | [Faire de même pour les comptes](2026-12-21-1706-use-theme-tokens-in-auth-and-user-components.md) `9128220`                         | Connexion et espace membre.                       |
| 17:07 | [Faire de même pour la boutique et les modules](2026-12-21-1707-use-theme-tokens-in-shop-and-community-modules.md) `e8e946e`        | Neuf fichiers.                                    |
| 17:09 | [Corriger le dégradé de la carte de connexion](2026-12-21-1709-let-the-auth-card-gradient-end-on-the-theme-card-color.md) `86f13c1` | Il finissait en blanc.                            |
| 17:10 | [Décrire le mode sombre](2026-12-21-1710-document-the-dark-mode.md) `efcfc38`                                                       | Documentation seulement.                          |
| 17:13 | [Ajuster le cadre à l'image d'un partenaire](2026-12-21-1713-fit-the-partner-image-frame-to-the-image.md) `6762587`                 | Il était toujours en 4/3.                         |
| 17:15 | [Rendre lisibles les rôles et deux titres](2026-12-21-1715-theme-the-role-badge-and-the-headings-outside-cards.md) `fc0a406`        | En mode sombre.                                   |
| 17:16 | [Distinguer deux couleurs de graphique](2026-12-21-1716-separate-the-sixth-dark-chart-color-from-the-fourth.md) `ae0a848`           | Deux violets, en mode sombre.                     |
| 17:19 | [Changer d'outil de vérification pour React](2026-12-21-1719-replace-eslint-plugin-react-with-eslint-react.md) `19cb644`            | L'ancien ne vérifiait rien et bloquait ESLint 10. |
| 17:21 | [Colorer le panier comme les autres cartes](2026-12-21-1721-give-the-cart-panels-the-theme-card-colors.md) `8df916e`                | Il était pâle en mode sombre.                     |
| 17:23 | [Éclaircir le rouge des erreurs](2026-12-21-1723-brighten-the-dark-destructive-color-for-readable-errors.md) `5c789ad`              | En mode sombre.                                   |
| 17:38 | [Passer à ESLint 10](2026-12-21-1738-upgrade-eslint-to-10.md) `41e164a`                                                             | Débloqué par `19cb644`.                           |
| 17:48 | [Garder l'état pendant le développement](2026-12-21-1748-enforce-fast-refresh-boundaries-with-react-refresh-lint.md) `524b4a5`      | Une page entière se rechargeait.                  |
| 18:11 | [Permettre d'envoyer un second message](2026-12-21-1811-keep-form-fields-registered-across-react-hook-form-resets.md) `323b618`     | Le formulaire restait rempli.                     |
| 18:12 | [Adapter la connexion au compilateur](2026-12-21-1812-restructure-uselogin-so-the-react-compiler-can-compile-it.md) `43fbb8c`       | Il sautait ce fichier.                            |
| 18:13 | [Activer le compilateur de React](2026-12-21-1813-enable-the-react-compiler.md) `57a830a`                                           | Il évite les affichages inutiles tout seul.       |
| 18:28 | [Refaire le haut de l'accueil](2026-12-21-1828-redesign-the-home-hero-with-the-logo-beside-the-title.md) `7deed6c`                  | Logo, titre, dégradé.                             |
| 18:31 | [Réduire sa hauteur](2026-12-21-1831-reduce-the-home-hero-height.md) `75efe87`                                                      | Trois marges.                                     |
| 18:32 | [Laisser un membre modifier son profil](2026-12-21-1832-let-members-edit-their-community-profile.md) `f4bf19a`                      | Ville, métier, citation…                          |
| 18:37 | [Montrer ce profil sur la fiche](2026-12-21-1837-show-the-community-profile-on-the-profile-page.md) `07c650b`                       | Avec le compte.                                   |
| 18:40 | [Donner la même marge à toutes les pages](2026-12-21-1840-give-pageshell-its-vertical-spacing-by-default.md) `74d0c06`              | Deux l'avaient oubliée.                           |
| 18:42 | [Laisser un membre envoyer sa « userbar »](2026-12-21-1842-let-members-upload-their-userbar.md) `c047ed2`                           | Une petite bannière de 350 × 19.                  |
| 18:49 | [Ajouter le profil public d'un membre](2026-12-21-1849-add-the-public-profile-of-a-member.md) `7e3b867`                             | `/public-profile/:id`.                            |
| 18:50 | [Relier un auteur à son profil](2026-12-21-1850-link-news-authors-to-their-public-profile.md) `6ca3a72`                             | Articles et commentaires.                         |
| 19:48 | [Modifier le profil sur place](2026-12-21-1948-edit-the-profile-in-place-on-the-profile-card.md) `869b63c`                          | Au lieu d'une page à part.                        |
| 19:49 | [Relier la fiche à l'avatar et à la bannière](2026-12-21-1949-link-the-profile-card-to-the-avatar-and-userbar-pages.md) `6dd90cf`   | Deux boutons.                                     |
| 20:06 | [Séparer les adresses dans le menu du compte](2026-12-21-2006-move-addresses-to-their-own-group-in-the-user-menu.md) `99336af`      | Leur propre groupe.                               |
| 20:25 | [Refaire la galerie avec des tuiles](2026-12-21-2025-redesign-the-gallery-page-around-image-tiles.md) `74709b2`                     | L'arbre de catégories datait.                     |
| 20:28 | [Couper une ligne trop longue](2026-12-21-2028-wrap-the-category-frames-entry-of-agents-md-at-80-columns.md) `e0eb336`              | Documentation seulement.                          |
| 22:43 | [Partager la lecture de `?page=`](2026-12-21-2243-share-the-page-query-param-helpers-outside-news.md) `4e340e1`                     | D'autres modules en ont besoin.                   |
| 22:49 | [Reprendre les contacts entre membres](2026-12-21-2249-port-the-member-contacts-from-en-develop.md) `d373492`                       | `/user/contact`.                                  |
| 22:56 | [Ajouter les actions sur plusieurs éléments](2026-12-21-2256-add-a-shadcn-moderationactions-for-batch-selections.md) `1c38c93`      | Pour la messagerie et le forum.                   |
| 22:57 | [Reprendre la messagerie](2026-12-21-2257-port-the-member-mailbox-from-en-develop.md) `21f14a0`                                     | `/user/mailbox`.                                  |
| 23:09 | [Reprendre le forum](2026-12-21-2309-port-the-forum-from-en-develop.md) `98e72a0`                                                   | Catégories, sujets, messages.                     |

### Mardi 22 décembre 2026

| Heure | Commit                                                                                                                               | Ce qu'il change                                                                                     |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| 10:05 | [Ne plus annuler une demande acceptée](2026-12-22-1005-hide-the-cancel-action-on-accepted-sent-contact-requests.md) `c151ae8`        | Elle est devenue un contact.                                                                        |
| 10:25 | [Ne lister que les demandes en cours](2026-12-22-1025-show-only-the-open-requests-in-the-sent-contacts-tab.md) `6351cdf`             | Dans l'onglet « envoyées ».                                                                         |
| 10:39 | [Retirer une note périmée](2026-12-22-1039-drop-the-stale-note-on-accepted-sent-contact-requests.md) `2dcbf90`                       | Suite de `6351cdf`.                                                                                 |
| 10:40 | [Mêler les messages lus et non lus par date](2026-12-22-1040-mix-unread-and-read-messages-in-the-inbox-by-date.md) `d19bb89`         | Les non lus passaient tous devant.                                                                  |
| 11:34 | [Quitter tout de suite un message supprimé](2026-12-22-1134-redirect-at-once-after-deleting-a-message-for-good.md) `1f8391e`         | On attendait sept secondes.                                                                         |
| 11:35 | [Montrer la vraie raison d'un refus](2026-12-22-1135-show-the-detail-of-an-api-platform-error.md) `75f01a7`                          | Le message restait vague.                                                                           |
| 11:38 | [Revenir à la bonne page après une correction](2026-12-22-1138-go-back-to-the-page-of-an-edited-forum-post.md) `b43f2a4`             | Dans le forum.                                                                                      |
| 11:40 | [Ne plus cacher un message sous l'en-tête](2026-12-22-1140-keep-a-linked-forum-post-below-the-sticky-header.md) `a0eea04`            | En suivant un lien vers lui.                                                                        |
| 14:26 | [Traduire le bouton de fermeture](2026-12-22-1426-translate-the-close-button-of-dialogs-and-sheets.md) `10f0c9b`                     | Un lecteur d'écran disait « Close ».                                                                |
| 14:28 | [Ne proposer que des actions utiles](2026-12-22-1428-offer-only-the-moves-out-of-a-mailbox-folder.md) `8e2ab87`                      | Dans la messagerie.                                                                                 |
| 14:30 | [Montrer que le sujet d'une réponse est figé](2026-12-22-1430-show-the-fixed-subject-of-a-reply-as-read-only.md) `6b8bcf4`           | Il avait l'air modifiable.                                                                          |
| 14:31 | [Rendre sa couleur au titre d'un sujet](2026-12-22-1431-give-the-forum-topic-title-the-full-text-color.md) `fa64c45`                 | Il était grisé.                                                                                     |
| 14:32 | [Montrer que les catégories sont des liens](2026-12-22-1432-color-the-forum-root-categories-as-links.md) `010c686`                   | Rien ne le disait.                                                                                  |
| 15:14 | [Demander confirmation pour un lot de messages](2026-12-22-1514-confirm-the-batch-actions-of-the-mailbox.md) `558a520`               | Tout partait d'un clic.                                                                             |
| 16:13 | [Une seule boîte de confirmation pour tout le site](2026-12-22-1613-add-a-confirmation-dialog-for-the-whole-site.md) `bf2386c`       | « Supprimer ce commentaire ? » s'affiche aux couleurs du site, plus dans une fenêtre du navigateur. |
| 16:15 | [L'utiliser dans la messagerie](2026-12-22-1615-confirm-the-mailbox-actions-in-the-site-dialog.md) `a34d8b3`                         | Cinq actions, bouton rouge pour supprimer.                                                          |
| 16:18 | [L'utiliser pour les adresses](2026-12-22-1618-confirm-the-deletion-of-an-address-in-the-site-dialog.md) `80fdf08`                   | Même changement.                                                                                    |
| 16:19 | [L'utiliser pour les contacts](2026-12-22-1619-confirm-the-contact-actions-in-the-site-dialog.md) `1ca4ab9`                          | Quatre actions.                                                                                     |
| 16:20 | [L'utiliser pour les commentaires](2026-12-22-1620-confirm-the-deletion-of-a-news-comment-in-the-site-dialog.md) `1451cb0`           | Même changement.                                                                                    |
| 16:21 | [L'utiliser dans le forum](2026-12-22-1621-confirm-the-forum-deletions-in-the-site-dialog.md) `e35a626`                              | Sujets et messages.                                                                                 |
| 16:24 | [Rendre sa place au clavier après la question](2026-12-22-1624-give-the-focus-back-after-a-confirmation.md) `f456b1e`                | Elle était perdue.                                                                                  |
| 17:07 | [Envoyer le formulaire de contact à community](2026-12-22-1707-send-the-contact-form-to-api-community-send-mail.md) `e802555`        | Il a changé de service.                                                                             |
| 17:10 | [Donner une image à toutes les catégories](2026-12-22-1710-take-a-gallery-cover-from-the-whole-branch-of-a-category.md) `dcd9c4a`    | Certaines n'avaient qu'un fond uni.                                                                 |
| 17:10 | [Corriger un commentaire faux](2026-12-22-1710-say-that-the-gallery-category-lists-are-paginated.md) `e1d8ee7`                       | Les catégories sont bien paginées.                                                                  |
| 17:12 | [Compter une vue sans tout recharger](2026-12-22-1712-count-a-gallery-view-in-the-cache-instead-of-reloading-the.md) `a689904`       | Un clic relançait toutes les demandes.                                                              |
| 17:12 | [Décrire la nouvelle galerie](2026-12-22-1712-describe-the-redesigned-gallery-in-the-migration-notes.md) `f68c9e3`                   | Documentation seulement.                                                                            |
| 17:20 | [Ne plus attendre de réponse du formulaire de contact](2026-12-22-1720-expect-no-body-from-the-contact-form-endpoint.md) `04379c8`   | Le serveur ne renvoie rien.                                                                         |
| 17:31 | [Partager les cadres de la galerie](2026-12-22-1731-share-the-gallery-header-pills-and-sections-with-other.md) `6375e0a`             | Pour le jukebox.                                                                                    |
| 17:32 | [Refaire le jukebox](2026-12-22-1732-redesign-the-jukebox-around-record-sleeves-and-a-single.md) `4bb759f`                           | Des pochettes et un seul lecteur.                                                                   |
| 17:39 | [Piloter le lecteur avec les touches du clavier](2026-12-22-1739-control-the-jukebox-player-from-the-system-media-keys.md) `0812735` | Et depuis un casque ou l'écran verrouillé.                                                          |
| 17:44 | [Lire l'annuaire des membres](2026-12-22-1744-load-the-member-directory-for-the-signed-in-account.md) `19e6eb5`                      | Réservé aux connectés.                                                                              |
| 17:45 | [Choisir qui ajouter en contact](2026-12-22-1745-let-the-member-pick-whom-to-add-as-a-contact.md) `418893f`                          | Il fallait passer par un profil public.                                                             |
| 17:46 | [Ajouter le bouton « Ajouter un contact »](2026-12-22-1746-link-the-contacts-page-to-the-add-contact-page.md) `050cf82`              | La page n'était pas accessible.                                                                     |
| 17:46 | [Noter l'annuaire dans la documentation](2026-12-22-1746-record-the-member-directory-in-the-community-migration-notes.md) `949ee31`  | Documentation seulement.                                                                            |
| 18:03 | [Tester l'annuaire avec deux comptes](2026-12-22-1803-test-the-member-directory-across-accounts.md) `8f878c3`                        | Chacun a le sien.                                                                                   |
| 18:13 | [Partager le choix d'un membre](2026-12-22-1813-share-the-member-directory-picker-between-features.md) `9e2540b`                     | Contacts et messagerie.                                                                             |
| 18:13 | [Corriger le script de ménage](2026-12-22-1813-report-branches-open-in-a-worktree-in-the-cleanup-script.md) `bd6fe0c`                | Il lisait `+` comme un nom de branche.                                                              |
| 18:14 | [Écrire à n'importe quel membre](2026-12-22-1814-let-the-author-pick-recipients-from-the-member-directory.md) `e158f43`              | Et plus seulement à ses contacts.                                                                   |
| 18:14 | [Le noter dans la documentation](2026-12-22-1814-record-that-the-mailbox-uses-the-member-directory.md) `cb2ca38`                     | Suite de `e158f43`.                                                                                 |
| 18:20 | [Ajouter la lecture aléatoire](2026-12-22-1820-add-shuffle-to-the-jukebox-player.md) `be4db59`                                       | Dans le jukebox.                                                                                    |
| 18:56 | [Ajouter la répétition](2026-12-22-1856-add-a-repeat-mode-to-the-jukebox-player.md) `f740025`                                        | La liste, ou un morceau.                                                                            |
| 18:59 | [Moderniser le pied de page](2026-12-22-1859-modernize-the-site-footer.md) `e41d111`                                                 | Toutes les pages et tous les modules.                                                               |
| 19:08 | [Garder le menu réduit jusqu'à 1280 px](2026-12-22-1908-show-the-mobile-menu-until-the-full-header-fits.md) `f90062c`                | La page débordait sur tablette.                                                                     |
| 19:08 | [Garder le pied de page en vue](2026-12-22-1908-keep-the-footer-in-view-on-short-pages.md) `bd1c619`                                 | Les pages courtes le poussaient trop bas.                                                           |
| 19:15 | [Garder la musique d'une page à l'autre](2026-12-22-1915-keep-the-jukebox-playing-on-every-page.md) `cced02a`                        | Quitter le jukebox la coupait.                                                                      |
| 19:18 | [Nommer le bouton de connexion sur téléphone](2026-12-22-1918-name-the-header-sign-in-button-on-small-screens.md) `da4fa95`          | Il n'avait plus qu'une icône.                                                                       |

### Mercredi 23 décembre 2026

| Heure | Commit                                                                                                                                | Ce qu'il change                                                                               |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 17:29 | [Retirer le grand nom du pied de page](2026-12-23-1729-drop-the-large-site-name-from-the-footer.md) `c0f549e`                         | Le logo le dit déjà.                                                                          |
| 18:33 | [Retirer une bande de couleur](2026-12-23-1833-remove-the-band-of-color-behind-the-jukebox-player.md) `c506414`                       | De chaque côté du lecteur.                                                                    |
| 18:53 | [Une panne de page ne fait plus tomber le site](2026-12-23-1853-show-an-error-page-when-a-page-crashes-or-fails-to-load.md) `7e92498` | Le menu, le pied de page et la musique restent quand une page plante.                         |
| 18:56 | [Ne charger que la page demandée](2026-12-23-1856-load-every-page-on-demand.md) `65911f6`                                             | La moitié des pages partait dans le premier fichier ; elles arrivent maintenant à la demande. |
| 18:59 | [Charger les textes avec la page](2026-12-23-1859-load-translations-with-the-page-that-uses-them.md) `711f644`                        | 56 fichiers de traduction au démarrage, contre deux par langue maintenant.                    |
| 19:00 | [Ne pas insister quand l'API dit non](2026-12-23-1900-stop-retrying-requests-the-api-refused.md) `5472a29`                            | Un sujet supprimé affichait un chargement pendant sept secondes avant l'erreur.               |
| 19:03 | [Trente secondes de mémoire](2026-12-23-1903-reuse-data-read-less-than-30-seconds-ago.md) `fb05f15`                                   | Revenir en arrière n'appelle plus l'API pour une page lue à l'instant.                        |
| 19:07 | [Écrire ces règles de chargement](2026-12-23-1907-document-page-loading-error-pages-and-query-defaults.md) `4c0f6c0`                  | Documentation seulement.                                                                      |

### Jeudi 24 décembre 2026

| Heure | Commit                                                                                                                       | Ce qu'il change                                                                                      |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 00:03 | [Nettoyer après chaque test](2026-12-24-0003-restore-the-fake-location-after-each-error-page-test.md) `6434107`              | Un échec gênait les suivants.                                                                        |
| 00:04 | [Corriger une phrase exagérée](2026-12-24-0004-correct-what-a-missing-suspense-boundary-does.md) `273a31c`                   | Le site ne casse pas, il se fige.                                                                    |
| 00:27 | [Déclarer la vraie langue de la page](2026-12-24-0027-declare-the-page-in-the-language-it-is-shown-in.md) `083ae2a`          | Le français était lu avec l'accent anglais.                                                          |
| 00:46 | [Le code et les textes partent ensemble](2026-12-24-0046-load-a-page-and-its-translations-at-the-same-time.md) `7c99541`     | Un premier clic coûtait deux attentes à la suite ; il n'en coûte plus qu'une.                        |
| 00:48 | [Montrer qu'une page se charge](2026-12-24-0048-show-a-progress-bar-while-a-page-loads.md) `380d917`                         | Rien ne disait que le clic était pris.                                                               |
| 00:48 | [Montrer toutes les catégories](2026-12-24-0048-wrap-category-pills-onto-several-lines.md) `c33a663`                         | La moitié était cachée.                                                                              |
| 00:58 | [Retrouver l'icône de l'onglet partout](2026-12-24-0058-find-the-tab-icon-from-any-address.md) `857097a`                     | Elle manquait sur les pages profondes.                                                               |
| 00:59 | [Permettre au clavier de sauter l'en-tête](2026-12-24-0059-let-the-keyboard-skip-the-header.md) `3fd677f`                    | Il fallait dix appuis sur Tab.                                                                       |
| 01:31 | [Corriger le nom du projet](2026-12-24-0131-rename-the-target-project-to-en-develop-v3.md) `68d75ac`                         | Documentation seulement.                                                                             |
| 15:22 | [Suivre le nouveau groupe GitLab](2026-12-24-1522-point-the-skills-to-the-en-develop-v3-gitlab-project.md) `0521f47`         | `en-develop-v3`.                                                                                     |
| 17:08 | [Lire `?page=` partout de la même façon](2026-12-24-1708-read-the-list-page-through-the-shared-helper.md) `e05e039`          | Six copies.                                                                                          |
| 17:09 | [Ramener à la dernière page du livre d'or](2026-12-24-1709-send-a-past-the-end-guestbook-page-to-the-last-one.md) `319ec28`  | Un vieux lien le disait vide.                                                                        |
| 17:18 | [Corriger trois commentaires](2026-12-24-1718-update-the-notes-on-a-forum-categorys-topic-list.md) `c0617f9`                 | Le serveur a changé.                                                                                 |
| 17:21 | [Faire de même dans toutes les listes](2026-12-24-1721-send-a-past-the-end-page-to-the-last-one-in-every-list.md) `b8ef71a`  | Suite de `319ec28`.                                                                                  |
| 17:44 | [Montrer une capture entière](2026-12-24-1744-show-the-whole-screenshot-on-a-portfolio-site-page.md) `fb9c2d2`               | Sept sur dix-neuf étaient coupées.                                                                   |
| 19:17 | [Élargir la fiche dans un aperçu](2026-12-24-1917-give-the-detail-card-its-full-width-in-a-preview-dialog.md) `8737a2c`      | Elle coupait les mots.                                                                               |
| 19:18 | [Aligner les cartes des partenaires](2026-12-24-1918-align-the-partner-cards-with-a-4-3-thumbnail.md) `0f9cc69`              | Des blancs apparaissaient sous les titres.                                                           |
| 19:22 | [Proposer un partenaire avec son image](2026-12-24-1922-let-a-member-send-the-image-of-a-proposed-partner.md) `0e2c2e7`      | Sans image, une proposition ne pouvait jamais être publiée ; le membre l'envoie maintenant lui-même. |
| 20:14 | [Rendre visibles les ronds des réponses](2026-12-24-2014-make-the-survey-answer-circles-visible.md) `f982e6e`                | Dans les sondages.                                                                                   |
| 20:15 | [Dessiner le camembert dans le sens de l'horloge](2026-12-24-2015-draw-the-survey-pie-clockwise-from-the-top.md) `cc5d7d3`   | En partant du haut.                                                                                  |
| 20:43 | [Garder la pagination dans sa liste](2026-12-24-2043-keep-the-pagination-within-its-list-on-narrow-screens.md) `8de2a46`     | « Précédent » était hors de l'écran.                                                                 |
| 20:46 | [Revenir en haut en changeant de page](2026-12-24-2046-go-back-to-the-top-of-a-list-from-its-bottom-pagination.md) `cb76edb` | On restait en bas de la nouvelle.                                                                    |
| 20:47 | [Retirer un texte inutile](2026-12-24-2047-remove-an-unused-survey-chart-label.md) `5b5aef5`                                 | Dans les sondages.                                                                                   |

### Vendredi 25 décembre 2026

| Heure | Commit                                                                                                                 | Ce qu'il change                                                                            |
| ----- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 21:47 | [La même galerie pour tout le monde](2026-12-25-2147-share-the-gallery-and-jukebox-cache-between-readers.md) `dc5462e` | L'API ne révèle plus l'auteur aux administrateurs, donc une seule copie en mémoire suffit. |

### Samedi 26 décembre 2026

| Heure | Commit                                                                                                                                  | Ce qu'il change                                                                                            |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 14:58 | [Nommer le fil d'Ariane en français](2026-12-26-1458-name-the-breadcrumb-in-the-language-of-the-page.md) `94a073e`                      | Un lecteur d'écran disait « breadcrumb ».                                                                  |
| 14:59 | [Ne plus annoncer deux fois l'attente](2026-12-26-1459-hide-the-spinner-of-a-busy-button-from-screen-readers.md) `f6a4010`              | Un bouton occupé disait aussi « Loading ».                                                                 |
| 15:00 | [Se souvenir d'un vote, même entre deux onglets](2026-12-26-1500-read-the-survey-vote-status-through-an-external-store.md) `6f7bead`    | Le formulaire restait affiché après un vote fait ailleurs, et un stockage bloqué faisait planter la carte. |
| 15:07 | [« Il y a 2 minutes » avance enfin](2026-12-26-1507-keep-relative-dates-moving-while-a-page-stays-open.md) `e7a2d30`                    | Une horloge commune met les dates à jour chaque minute, sur un seul minuteur.                              |
| 15:20 | [Réduire le cadre vide d'un site sans capture](2026-12-26-1520-reduce-the-empty-screenshot-frame-on-a-portfolio-site-page.md) `c8646dd` | Il cachait le texte.                                                                                       |
| 15:21 | [Écrire la règle des composants purs](2026-12-26-1521-document-that-components-stay-pure.md) `784c341`                                  | Documentation seulement.                                                                                   |
| 15:31 | [Tester le vote dans deux onglets](2026-12-26-1531-test-the-survey-vote-across-tabs-in-a-real-browser.md) `c1d056e`                     | Dans un vrai navigateur.                                                                                   |
| 15:41 | [Traduire les messages d'erreur](2026-12-26-1541-show-error-messages-in-the-language-of-the-site.md) `07fee18`                          | Un visiteur anglais les lisait en français.                                                                |
| 15:47 | [Séparer les milliers des clics](2026-12-26-1547-separate-the-thousands-of-a-partners-click-count.md) `700cb95`                         | « 8 330 ».                                                                                                 |
| 15:48 | [Retirer l'adresse de la fiche d'un partenaire](2026-12-26-1548-remove-the-address-from-a-partners-page.md) `5e3aea8`                   | Le bouton y mène déjà.                                                                                     |
| 15:50 | [Expliquer la lenteur des tests sous WSL](2026-12-26-1550-explain-the-slow-start-of-the-e2e-suite-on-wsl.md) `056e60c`                  | Environ deux minutes au départ.                                                                            |
| 15:59 | [Ne tester que ce qui change avant un commit](2026-12-26-1559-run-only-related-tests-before-a-commit-on-5-workers.md) `2e37cfa`         | Deux commits à la fois figeaient la machine.                                                               |
| 16:12 | [Écrire les règles des hooks](2026-12-26-1612-document-the-rules-of-hooks.md) `75400dc`                                                 | Documentation seulement.                                                                                   |
| 16:19 | [Afficher les votes sous le camembert](2026-12-26-1619-show-the-votes-of-each-survey-answer-under-the-pie.md) `68741c0`                 | Il fallait survoler les parts.                                                                             |
| 16:20 | [Dire pourquoi un vote est refusé](2026-12-26-1620-say-why-a-survey-vote-was-refused.md) `06ff52d`                                      | Une erreur vague s'affichait.                                                                              |
| 16:26 | [Rediriger plus simplement](2026-12-26-1626-redirect-during-render-on-the-auth-success-pages.md) `504cdef`                              | Trois pages de réussite.                                                                                   |
| 16:30 | [Vérifier un lien de réinitialisation, une seule fois](2026-12-26-1630-check-the-password-reset-token-with-a-query.md) `d60dda2`        | Une coupure passagère ne fait plus dire que le lien est invalide.                                          |
| 16:43 | [Isoler le rechargement de la page](2026-12-26-1643-reload-the-page-through-a-helper-the-tests-can-mock.md) `cb812ae`                   | Les tests remplaçaient `window`.                                                                           |
| 16:48 | [Rendre les tests trois fois plus rapides](2026-12-26-1648-run-the-tests-in-vitests-vmforks-pool.md) `862741c`                          | 17 secondes au lieu de 56.                                                                                 |
| 16:51 | [Ramener à l'écran la catégorie ouverte](2026-12-26-1651-bring-an-opened-category-back-on-screen.md) `c1e3b57`                          | Elle s'affichait au-dessus.                                                                                |
| 17:03 | [Surveiller les pipelines en arrière-plan](2026-12-26-1703-watch-the-pipelines-in-the-background-when-delivering.md) `1340c2e`          | Pendant une livraison.                                                                                     |
| 17:26 | [Séparer les milliers partout ailleurs](2026-12-26-1726-separate-the-thousands-in-the-gallery-and-the-jukebox.md) `d874bec`             | Galerie et jukebox.                                                                                        |
| 17:29 | [Nommer un morceau illisible et passer au suivant](2026-12-26-1729-name-the-song-that-cannot-be-played-and-skip-it.md) `f028814`        | La musique s'arrêtait sans un mot.                                                                         |
| 17:34 | [Ajouter le skill `/plus-tard`](2026-12-26-1734-add-the-plus-tard-skill.md) `01497b7`                                                   | Noter ce qui est reporté.                                                                                  |
| 17:45 | [Jouer toute une catégorie](2026-12-26-1745-play-a-whole-jukebox-category.md) `0f0cc01`                                                 | La lecture s'arrêtait après 30 morceaux.                                                                   |
| 18:02 | [Retrouver le morceau en cours dans sa liste](2026-12-26-1802-link-the-players-title-to-its-song-in-the-jukebox-list.md) `664897a`      | Un clic sur son titre.                                                                                     |
| 18:21 | [Mener au commentaire que l'on vient d'écrire](2026-12-26-1821-bring-the-reader-to-the-comment-after-adding-or-editing-it.md) `e12a6c0` | On arrivait à la première page.                                                                            |
| 18:23 | [Revenir à la page après la connexion](2026-12-26-1823-come-back-to-the-page-after-signing-in-from-its-login-link.md) `24192a5`         | On arrivait sur l'espace membre.                                                                           |
| 18:23 | [Rendre lisibles un texte et un trait](2026-12-26-1823-make-the-article-text-and-comment-separator-readable.md) `c4db1da`               | Dans les actualités.                                                                                       |
| 18:25 | [Faire tenir l'en-tête sur un petit écran](2026-12-26-1825-keep-the-header-within-a-320-px-screen-when-signed-in.md) `264c0ca`          | 320 px, une fois connecté.                                                                                 |
| 18:35 | [Garder les onglets dans leur cadre](2026-12-26-1835-keep-the-contact-and-mailbox-tabs-in-their-frame-on-mobile.md) `fa6bef4`           | Sur téléphone.                                                                                             |
| 18:36 | [Montrer les alertes dans le menu du compte](2026-12-26-1836-show-the-pending-counts-in-the-user-menu.md) `99c128b`                     | Elles étaient invisibles sur téléphone.                                                                    |
| 18:36 | [Relire les contacts après un refus](2026-12-26-1836-read-the-contacts-again-after-a-refused-action.md) `0a8ec8a`                       | Une carte périmée restait affichée.                                                                        |
| 18:37 | [Corriger « Depuis 28 septembre »](2026-12-26-1837-fix-the-french-date-of-a-contact.md) `41d9365`                                       | « Depuis **le** 28 septembre ».                                                                            |
| 18:37 | [Dire qu'un membre est déjà un contact](2026-12-26-1837-tell-on-a-profile-that-the-member-is-already-a-contact.md) `6fe143d`            | Son profil proposait encore de l'ajouter.                                                                  |
| 18:56 | [Écrire un message depuis un message ouvert](2026-12-26-1856-offer-a-new-message-from-the-page-of-a-message.md) `0c52287`               | Comme sur l'ancien site.                                                                                   |
| 18:56 | [Relire la messagerie après un refus](2026-12-26-1856-read-the-mailbox-again-after-a-refused-action.md) `483953b`                       | Un message supprimé ailleurs restait.                                                                      |
| 18:57 | [Ne lister les membres que pendant une recherche](2026-12-26-1857-list-the-recipients-only-during-a-search.md) `a0e8f9b`                | La liste cachait le formulaire.                                                                            |
| 18:57 | [Rendre visibles les cases à cocher](2026-12-26-1857-make-the-selection-checkboxes-visible.md) `a274162`                                | Messagerie et forum.                                                                                       |
| 18:58 | [Ouvrir un message en cliquant sur sa ligne](2026-12-26-1858-open-a-message-from-its-whole-row.md) `7736126`                            | Et plus seulement sur son titre.                                                                           |
| 18:58 | [Corriger la date et les deux-points](2026-12-26-1858-fit-the-message-date-on-one-line-and-fix-the-english-colon.md) `9dcbbba`          | Dans la messagerie.                                                                                        |
| 19:03 | [Ranger le formulaire de contact dans son module](2026-12-26-1903-move-the-contact-form-into-its-own-feature.md) `782ca64`              | Il était dispersé dans cinq dossiers.                                                                      |
| 19:09 | [Relire le forum après un refus](2026-12-26-1909-refresh-the-forum-after-a-refused-action.md) `cc7aeef`                                 | Même correction que `483953b`.                                                                             |
| 19:10 | [Signaler les sujets d'une catégorie principale](2026-12-26-1910-link-to-the-topics-placed-directly-in-a-root-category.md) `ea9ebac`    | L'accueil du forum les oubliait.                                                                           |
| 19:11 | [Mettre les boutons sous le titre](2026-12-26-1911-move-the-topic-actions-below-the-title-on-mobile.md) `34d30c9`                       | Sur téléphone.                                                                                             |
| 19:11 | [Réduire l'avatar dans le forum](2026-12-26-1911-shrink-the-author-avatar-of-the-forum-posts.md) `187eeb5`                              | Un grand rond pour une lettre.                                                                             |
| 19:12 | [Corriger trois détails du forum](2026-12-26-1912-fix-the-forum-last-post-overflow-colons-and-header-gap.md) `9c3a5cd`                  | Titre trop long, deux-points, bande vide.                                                                  |
| 19:22 | [Inscrire un membre dans sa langue](2026-12-26-1922-register-members-in-the-language-they-are-reading.md) `b28cf1f`                     | Les e-mails partaient toujours en français.                                                                |
| 19:23 | [Garder les boutons dans la carte](2026-12-26-1923-keep-the-dashboard-buttons-inside-the-card-on-mobile.md) `ebc596c`                   | Sur le tableau de bord, sur téléphone.                                                                     |
| 19:23 | [Rendre les menus utilisables au clavier](2026-12-26-1923-make-the-header-menus-usable-with-the-keyboard.md) `1639a76`                  | Un second Entrée déconnectait.                                                                             |
| 19:24 | [Annoncer forum, messagerie et actualités](2026-12-26-1924-list-the-forum-mailbox-and-news-on-the-dashboard.md) `e989dbb`               | Sur le tableau de bord.                                                                                    |
| 19:24 | [Corriger des textes de formulaires](2026-12-26-1924-fix-the-avatar-password-and-sign-in-form-texts.md) `518e113`                       | Avatar, mot de passe, connexion.                                                                           |
| 19:25 | [Montrer le nombre de messages du forum](2026-12-26-1925-show-the-forum-post-count-on-the-profile.md) `07df260`                         | Sur le profil.                                                                                             |
| 19:26 | [Reporter le retrait des faux boutons de connexion](2026-12-26-1926-plan-the-removal-of-the-fake-sign-in-options.md) `1da3d2e`          | Google, Facebook, Apple.                                                                                   |
| 19:41 | [Donner son fil d'Ariane à la page 404](2026-12-26-1941-show-the-404-page-in-its-own-breadcrumb.md) `79da17a`                           | Elle gardait le précédent.                                                                                 |
| 19:41 | [Retirer des textes inutilisés](2026-12-26-1941-remove-unused-common-texts.md) `784b2cf`                                                | Repris de l'ancien site.                                                                                   |
| 19:43 | [Retirer un titre en double](2026-12-26-1943-remove-the-repeated-title-of-the-contact-form.md) `4b26f51`                                | Sur la page de contact.                                                                                    |
| 19:44 | [Dire quel service répond à chaque module](2026-12-26-1944-map-the-features-to-the-backend-services.md) `51574dc`                       | Documentation seulement.                                                                                   |
| 19:48 | [Donner la même hauteur aux images de l'accueil](2026-12-26-1948-give-the-home-news-images-the-same-height.md) `6c38b0a`                | Une photo en hauteur doublait sa carte.                                                                    |
| 19:49 | [Noter l'abandon du forum sur l'accueil](2026-12-26-1949-record-that-the-home-keeps-no-forum-part.md) `120dfb9`                         | Documentation seulement.                                                                                   |
| 19:53 | [Recadrer toutes les images des actualités](2026-12-26-1953-crop-the-images-of-the-news-list-to-one-format.md) `d1c3662`                | Suite de `6c38b0a`.                                                                                        |
| 20:12 | [Visiter toutes les pages automatiquement](2026-12-26-2012-add-a-browser-tour-of-every-page.md) `9eddc47`                               | `npm run e2e:pages`.                                                                                       |
| 20:12 | [Vérifier les menus au clavier](2026-12-26-2012-check-the-header-menus-with-the-keyboard.md) `2f3ff30`                                  | Dans cette visite.                                                                                         |
| 20:20 | [Faire passer deux boutons à la ligne](2026-12-26-2020-wrap-the-actions-of-the-reset-e-mail-page.md) `5b382e1`                          | Sur un écran de 320 px.                                                                                    |
| 20:20 | [Donner un titre principal à chaque page](2026-12-26-2020-give-every-page-a-main-heading.md) `027e387`                                  | Plusieurs n'en avaient pas.                                                                                |
| 20:20 | [Encadrer tous les formulaires de compte](2026-12-26-2020-frame-every-auth-form-like-the-sign-in-one.md) `22913bb`                      | Comme celui de la connexion.                                                                               |
| 20:21 | [Renforcer les textes pâles](2026-12-26-2021-raise-the-contrast-of-the-pale-texts.md) `e4c2b5e`                                         | Contraste de 4,5 pour 1.                                                                                   |
| 20:21 | [Agrandir le bouton « voir le mot de passe »](2026-12-26-2021-enlarge-the-show-password-buttons.md) `7115a97`                           | 36 px au lieu de 20.                                                                                       |
| 20:23 | [Nommer les catégories par leur titre](2026-12-26-2023-name-the-shop-categories-by-their-title.md) `5e16384`                            | Un lecteur d'écran lisait un identifiant.                                                                  |
| 20:23 | [Relier les onglets à leur contenu](2026-12-26-2023-link-the-mailbox-and-contact-tabs-to-their-panel.md) `c1abb2c`                      | Ils pointaient vers rien.                                                                                  |
| 20:24 | [Souligner un lien](2026-12-26-2024-underline-the-link-of-the-reset-e-mail-page.md) `b064e00`                                           | Seule sa couleur le montrait.                                                                              |
| 20:24 | [Donner le même bouton aux formulaires de compte](2026-12-26-2024-give-the-auth-forms-one-submit-button.md) `6c246d9`                   | Il y en avait trois styles.                                                                                |
| 20:25 | [Détacher les champs de leur carte](2026-12-26-2025-set-the-auth-fields-apart-from-their-card-in-light-mode.md) `edd1deb`               | Blanc sur blanc.                                                                                           |
| 20:28 | [Étendre ce fond gris à tous les formulaires](2026-12-26-2028-extend-the-gray-field-background-to-every-form.md) `54358f7`              | Suite de `edd1deb`.                                                                                        |
| 20:31 | [Donner la même couleur à tous les boutons d'envoi](2026-12-26-2031-color-every-form-button-like-the-contact-form-one.md) `a5afd2d`     | Noir en clair, blanc en sombre.                                                                            |
| 20:31 | [Ajouter le contrôle d'un module](2026-12-26-2031-add-the-check-module-skill.md) `700e979`                                              | Le skill `/check-module`.                                                                                  |
| 20:32 | [Visiter les pages avant une livraison visible](2026-12-26-2032-tour-the-pages-before-delivering-a-visible-change.md) `dfbd6fa`         | Dans `/livrer`.                                                                                            |
| 20:36 | [Partager le champ mot de passe](2026-12-26-2036-share-one-password-field-between-the-forms.md) `f8ec0f9`                               | Il était recopié huit fois.                                                                                |
| 20:37 | [Annoncer les champs en erreur des pages de compte](2026-12-26-2037-announce-the-invalid-fields-of-the-auth-forms.md) `de636e9`         | E-mail et pseudo.                                                                                          |
| 20:40 | [Afficher la vraie règle du mot de passe](2026-12-26-2040-match-the-password-requirements-to-the-actual-rule.md) `da7d9de`              | La liste en français était fausse.                                                                         |
| 20:41 | [Annoncer les erreurs de contact et d'avatar](2026-12-26-2041-announce-the-invalid-fields-of-the-contact-and-avatar-forms.md) `5254d4d` | Suite de `de636e9`.                                                                                        |
| 20:42 | [Annoncer les erreurs d'une adresse](2026-12-26-2042-announce-the-invalid-fields-of-the-address-form.md) `e0585f3`                      | Suite de `de636e9`.                                                                                        |
| 20:44 | [Utiliser le serveur déjà lancé pour les tests](2026-12-26-2044-run-the-browser-tests-on-the-server-already-started.md) `02e54ef`       | Vite en refuse un second.                                                                                  |
| 22:03 | [Relier chaque erreur à son champ](2026-12-26-2203-link-the-field-errors-to-their-fields.md) `78f62d5`                                  | Un lecteur d'écran disait « invalide » sans dire pourquoi.                                                 |
| 22:03 | [Signaler une erreur reliée à aucun champ](2026-12-26-2203-report-the-field-errors-linked-to-no-field-in-the-page-tour.md) `f03a246`    | Dans la visite des pages.                                                                                  |
| 22:08 | [Retirer six textes inutilisés](2026-12-26-2208-remove-six-unused-translation-texts.md) `a455d20`                                       | Dans quatre modules.                                                                                       |
| 22:11 | [Placer le curseur sur la première erreur](2026-12-26-2211-focus-the-recipient-search-when-a-message-has-no-recipient.md) `fb80c5b`     | Dans un message sans destinataire.                                                                         |

### Dimanche 27 décembre 2026

| Heure | Commit                                                                                                                                         | Ce qu'il change                                                                                      |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 12:50 | [Relier les aides à leur champ](2026-12-27-1250-link-the-field-hints-to-their-fields.md) `f7cd4b8`                                             | Elles n'étaient pas lues.                                                                            |
| 12:58 | [Laisser faire les gestionnaires de mots de passe](2026-12-27-1258-let-password-managers-fill-and-save-the-passwords.md) `d7528a1`             | Des champs pièges les tenaient à l'écart ; ils savent maintenant quoi remplir et quoi enregistrer.   |
| 13:03 | [Dire pourquoi une action de contact est refusée](2026-12-27-1303-say-why-a-contact-action-was-refused.md) `578db3b`                           | Le message restait vague.                                                                            |
| 13:05 | [Revenir sur une demande ignorée](2026-12-27-1305-list-the-ignored-requests-and-let-the-member-accept-them.md) `e7dd0b7`                       | Un quatrième onglet liste les demandes ignorées, qu'on peut encore accepter.                         |
| 13:54 | [Mener à la demande déjà reçue](2026-12-27-1354-link-a-profile-to-the-request-its-member-already-sent.md) `366e64c`                            | Depuis le profil d'un membre.                                                                        |
| 14:18 | [Laisser le navigateur remplir une adresse](2026-12-27-1418-let-the-browser-fill-in-a-saved-address.md) `607da09`                              | Le formulaire le lui interdisait.                                                                    |
| 14:20 | [Demander à l'API au lieu de fouiller la liste](2026-12-27-1420-ask-the-api-which-request-links-a-profile-to-the-member.md) `7075cac`          | Le profil public pose une question précise, au lieu de lire cent contacts pour y chercher quelqu'un. |
| 14:24 | [Aider le navigateur dans les derniers formulaires](2026-12-27-1424-let-the-browser-fill-in-the-name-and-email-of-the-last-forms.md) `53aec0a` | Nom et e-mail.                                                                                       |
| 14:46 | [Tester les adresses appelées pour les contacts](2026-12-27-1446-test-the-contact-api-calls-and-the-pending-profile-button.md) `781f912`       | Une faute serait passée inaperçue.                                                                   |
| 14:52 | [Prévenir avant de perdre ce qu'on écrit](2026-12-27-1452-ask-before-leaving-a-form-that-has-been-started.md) `1714258`                        | Un clic malheureux effaçait un message en cours ; le site demande maintenant confirmation.           |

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

### Mercredi 30 décembre 2026

| Heure | Commit                                                                                                                    | Ce qu'il change                             |
| ----- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 20:18 | [Exiger une page par commit avant de pousser](2026-12-30-2018-require-a-page-for-every-commit-before-a-push.md) `0fa8597` | Écrite d'office, et vérifiée par `/livrer`. |

### Jeudi 31 décembre 2026

| Heure | Commit                                                                                                     | Ce qu'il change                                                                           |
| ----- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 17:54 | [La page d'un commit part dans ce commit](2026-12-31-1754-keep-the-page-of-a-commit-inside-that-commit.md) | Plus jamais de commit à part pour les pages : chacune rejoint le commit qu'elle explique. |
