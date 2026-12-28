# Tests de bout en bout (Playwright)

Ils pilotent un vrai Chromium contre le front servi par Vite et la vraie pile
`back_php`. Ils couvrent ce que les tests Vitest (jsdom, API simulée) ne
peuvent pas prouver : la session dans un navigateur réel, plusieurs onglets,
les réponses réelles de l'API et de la passerelle.

## Lancer

Prérequis, une fois :

```bash
npx playwright install chromium   # le navigateur, à la version de @playwright/test
cp .env.e2e.dist .env.e2e         # puis remplir les comptes de test
```

La pile back doit tourner (`make up` dans `back_php`). Ensuite :

```bash
npm run e2e              # toute la suite, sans fenêtre
npm run e2e -- e2e/auth/guards.spec.ts      # un fichier
npm run e2e -- --grep "another tab"         # les tests dont le titre correspond
npm run e2e:ui           # mode UI : liste, chronologie, DOM à chaque étape
npm run e2e -- --headed  # voir le navigateur
npm run e2e -- --debug   # pas à pas, avec l'inspecteur
npm run e2e:report       # rapport HTML de la dernière exécution
npx playwright show-trace test-results/<test>/trace.zip   # trace d'un échec
npx playwright codegen http://localhost:4300               # enregistrer des actions
```

## La visite des pages

```bash
npm run e2e:pages                             # toutes les pages, moins d'une minute
npm run e2e:pages -- --grep "/forum"          # celles dont le chemin correspond
npm run e2e:report                            # détail et captures de la dernière visite
```

Elle ouvre chaque page de `src/routes.tsx` en venant d'une autre, en visiteur,
membre ou modérateur, et relève tous ses défauts avant de passer à la suivante :

| Contrôle       | Ce qui est vérifié                                               |
| -------------- | ---------------------------------------------------------------- |
| titre          | le titre d'onglet change ; un seul `h1`                          |
| fil d'Ariane   | celui de la page, pas de la précédente                           |
| largeur        | rien ne dépasse à 320, 375, 768 et 1280 px, en français          |
| textes         | ni clé de traduction, ni `{{variable}}`, dans les deux langues   |
| accessibilité  | règles WCAG 2.2 AA d'axe, en thème clair et sombre               |
| formulaire     | envoyé vide, il répond avec nos messages, pas ceux du navigateur |
|                | messages d'erreur et textes d'aide sont reliés à leur champ      |
| erreurs        | ni erreur dans la console, ni réponse 4xx / 5xx                  |
| menus (à part) | Entrée ouvre, le focus arrive au bon endroit, Échap ferme        |
| API (à part)   | le back rend encore ce que les fixtures imitent (`api:check`)    |

`TOUR_SHOTS=<dossier>` y enregistre aussi trois captures par page. Le skill
`/check-module` s'en sert pour contrôler un module à l'œil.

Elle n'écrit rien : toute requête autre que `GET` reçoit un 204 simulé. Une page
sans défaut n'est pas forcément juste : la visite ne lit ni le sens d'un texte,
ni l'allure d'une mise en page.

**Une nouvelle route s'ajoute à `pages/pages.ts`** : `src/routes.test.tsx` échoue
sans elle. Ses `viewers` disent qui peut l'ouvrir : sans `guest`, la page doit
être sous `RequireAuthOutlet`. Le même test le vérifie, et `auth/guards.spec.ts`
l'ouvre en visiteur dans le navigateur. Un id du chemin est lu dans l'API par `pages/ids.ts`.

## Le serveur

Un serveur déjà lancé dans ce dossier (`npm run dev`, sur 4100) est réutilisé :
Vite en refuse un deuxième pour le même dossier. Sinon, il est lancé sur le port 4300. `E2E_PORT=4310 npm run e2e` impose un port.

**La commande reste muette environ 2 minutes au départ (WSL)** : Playwright
cherche d'abord un serveur déjà lancé, et la connexion au port fermé peut
rester en attente au lieu d'être refusée. Lancer le serveur avant, dans un
autre terminal (`npm run dev`), évite cette attente.

## Organisation

| Fichier                | Rôle                                                              |
| ---------------------- | ----------------------------------------------------------------- |
| `playwright.config.ts` | projets, serveur, traces                                          |
| `support/env.ts`       | comptes (`.env.e2e`), port, chemins des sessions                  |
| `support/fixtures.ts`  | `test` étendu (`header`, `openContext`), aides de connexion       |
| `auth.setup.ts`        | projet `setup` : vérifie la pile, enregistre une session par rôle |
| `auth/*.spec.ts`       | les scénarios d'authentification                                  |
| `forms/*.spec.ts`      | la question posée avant de quitter un formulaire commencé         |
| `layout/*.spec.ts`     | largeur du header, position du footer                             |
| `pages/`               | la visite des pages (sa config : `playwright.pages.config.ts`)    |
| `survey/*.spec.ts`     | le vote suivi d'un onglet à l'autre (vote simulé, rien en base)   |

Les sessions du setup sont dans `e2e/.auth/` (ignoré par git) et réutilisées
tant que le jeton vaut encore 5 minutes.

## Limite de connexion

La passerelle accepte **10 connexions par minute et 60 par heure**. Une
exécution en fait environ 7 ; sur un 429, l'aide de connexion attend la fin
de la fenêtre (`Retry-After`) et réessaie, d'où une exécution plus longue
quand on relance aussitôt. Un test qui n'a pas à éprouver le formulaire part
d'une session enregistrée (`test.use({ storageState })`) plutôt que de se
connecter.

## Écrire un test

- Viser l'élément comme un utilisateur : `getByRole`, `getByLabel`,
  `getByText`, en anglais (`locale: "en-US"`). Un sélecteur qui trouve deux
  éléments échoue (mode strict) : restreindre la recherche à une zone
  (`getByRole("menu").getByRole(...)`) ou ajouter `exact: true`.
- Attendre avec les assertions `await expect(locator).toBeVisible()`,
  `await expect(page).toHaveURL(...)` : elles réessaient jusqu'au délai. Jamais
  de `waitForTimeout` pour attendre l'application.
- Un test doit échouer quand la propriété qu'il vérifie est cassée : le
  vérifier en cassant le code un instant. Exemple : l'onglet passif de
  « several tabs » a l'API coupée (`page.route`), sinon une requête partie
  sans jeton le déconnecterait aussi et le test ne prouverait plus la synchro
  par l'événement `storage`.
- Pour le temps qui passe (expiration du jeton), piloter l'horloge de la
  page plutôt qu'attendre : `page.clock.install()` avant `goto`, puis
  `page.clock.fastForward("16:00")`. Seul le navigateur avance : le serveur
  accepte encore le jeton, ce qui isole le comportement du front (« expiring
  during use » dans `guards.spec.ts`).
