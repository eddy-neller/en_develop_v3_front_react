# Trois règles de sécurité gardées par des tests

> `2e46de5` · _Guard the auth invariants with unit tests_
> dimanche 20 décembre 2026, 20:45 · 6 fichiers, +132 −8

## En bref

Le site vient de changer de session. Ce commit relit les règles qui comptent et leur donne chacune un test. Deux d'entre elles avaient
un **vrai trou**.

## 1. Le jeton ne part que vers l'API

### `src/lib/api/httpClient.ts`

Le jeton était ajouté à **toutes** les requêtes. Une adresse complète vers un autre site, passée par le même outil, l'aurait reçu.
`isApiRequest()` compare maintenant l'origine **et** le chemin :

```ts
target.pathname === apiPath || target.pathname.startsWith(`${apiPath}/`);
```

Le `/` final n'est pas un détail : sans lui, `/api-autre` passerait pour `/api`. En cas de doute, la réponse est non.

## 2. On ne quitte pas le site après la connexion

### `utils/requestedPath.ts`

Vérifier que l'adresse commence par `/` ne suffisait pas. `//autre-site.com` et `/\autre-site.com` commencent aussi par `/`, et un
navigateur les ouvre **ailleurs**. Un lien piégé aurait mené, juste après une vraie connexion, vers une copie du site demandant le mot
de passe « encore une fois ».

## 3. La déconnexion efface tout

### `useLogout.test.ts`

La liste des données à effacer était tenue à la main. Le test la **découvre** : il cherche, dans toutes les clés de cache, celles qui
prennent un identifiant de compte, et vérifie que la déconnexion les vide.

Une nouvelle famille oubliée fera échouer ce test, avec son nom. Sans lui, la personne suivante sur l'ordinateur verrait les données de
la précédente.

## Les tests

| Test                                       | Ce qu'il prouve                        |
| ------------------------------------------ | -------------------------------------- |
| adresse complète de l'API                  | elle reçoit le jeton                   |
| autre site, autre chemin                   | ils ne le reçoivent pas                |
| `/user`, `/products?cat=42`                | les pages internes passent             |
| `//hôte`, `/\hôte`                         | refusées                               |
| `should find the user-scoped key families` | la recherche trouve bien quelque chose |

Le dernier est le témoin : une recherche qui ne trouverait aucune famille ferait passer le reste sans rien vérifier.

---

[← précédent](2026-12-20-2022-document-the-session-store-that-replaces-react-auth-kit.md) · [index](README.md) · [suivant →](2026-12-20-2106-add-a-playwright-end-to-end-suite-for-the-auth-session.md)
