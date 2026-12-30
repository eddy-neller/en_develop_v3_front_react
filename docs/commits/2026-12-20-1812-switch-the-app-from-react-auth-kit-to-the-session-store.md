# Le site quitte sa bibliothèque de session

> `a7ecb2b` · _Switch the app from react-auth-kit to the session store_
> dimanche 20 décembre 2026, 18:12 · 40 fichiers, +339 −1505

## En bref

Les deux commits précédents avaient écrit le remplaçant. Celui-ci **bascule tout le site**, et désinstalle `react-auth-kit` et
`@auth-kit/react-router`.

La session sait maintenant prévenir l'interface. Cela a deux effets visibles, assumés dans le message :

| Situation                                     | Avant                    | Après                 |
| --------------------------------------------- | ------------------------ | --------------------- |
| l'API refuse le jeton sur une page réservée   | la page restait affichée | retour à la connexion |
| connexion ou déconnexion dans un autre onglet | ignorée                  | suivie                |

## Fichier par fichier

### `App.tsx`

Le fournisseur de session disparaît : la nouvelle session n'a pas besoin d'envelopper l'application. Un appel, `clearExpiredSession()`,
oublie au démarrage un jeton déjà expiré.

### `httpClient.ts`

Il avait sa propre façon de lire et d'effacer le jeton. Il passe par le module commun. Effacer prévient donc aussi l'interface.

### `utils/requestedPath.ts` _(nouveau)_ et `GuestOnlyOutlet.tsx` : le piège de la bascule

Après une connexion, on doit revenir à la page demandée au départ. `useLogin` s'en chargeait. Mais la session est maintenant réactive :

```text
connexion → la session change → la page de connexion se retire AUSSITÔT vers /user
                              → useLogin arrive trop tard
```

Les deux lisent donc la page demandée au même endroit. Peu importe qui passe en premier, la destination est la même.

### Les hooks de données (galerie, jukebox, partenaires, panier, adresses, sondages)

`useAuthUser<AuthUser>()` devient `useAuthUser()`. Le type n'est plus à répéter partout, donc plus à se tromper.

### `routes.tsx`, `package.json`

`AuthOutlet` est remplacé par `RequireAuthOutlet`, et les deux paquets sont retirés.

## Les tests

| Test                                                    | Ce qu'il prouve                |
| ------------------------------------------------------- | ------------------------------ |
| `redirects to the page requested before login`          | le piège ci-dessus             |
| `ignores a requested page that is not an internal path` | on ne quitte pas le site       |
| 401 sans code connu                                     | la session est vraiment fermée |

La plupart des autres modifications remplacent une fausse session par une vraie, ce qui rend les tests plus fidèles.

## Une faille encore ouverte

« Commence par `/` » ne suffit pas à dire qu'une adresse est interne : `//autre-site.com` aussi. C'est corrigé le même soir (`2e46de5`).

---

[← précédent](2026-12-20-1802-add-requireauthoutlet-to-replace-react-auth-kits-authoutlet.md) · [index](README.md) · [suivant →](2026-12-20-1814-derive-the-casl-ability-from-the-session.md)
