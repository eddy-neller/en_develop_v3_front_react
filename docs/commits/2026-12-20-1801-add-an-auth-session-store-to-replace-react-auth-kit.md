# Une session écrite dans le projet

> `c540b69` · _Add an auth session store to replace react-auth-kit_
> dimanche 20 décembre 2026, 18:01 · 5 fichiers, +381 −0

## En bref

La session reposait sur la bibliothèque `react-auth-kit`. Elle avait un défaut de fond : elle **ne prévenait pas** l'interface d'un
changement. Se connecter ou se déconnecter ne redessinait rien de lui-même, et il fallait contourner partout.

```text
jeton (localStorage) → authSession → useAuthUser, useIsAuthenticated → écrans
                            ↑
      connexion, déconnexion, ou un AUTRE onglet
```

Ce commit écrit le remplaçant. **Rien ne l'utilise encore** : la bascule est `a7ecb2b`.

## Fichier par fichier

### `src/lib/auth/authSession.ts` _(nouveau)_

- **La même clé de stockage** que l'ancienne bibliothèque. Les personnes déjà connectées le restent après la mise à jour.
- **Le jeton est la seule source.** L'identifiant et les rôles y sont lus, jamais rangés à côté : deux copies finiraient par se
  contredire.
- **Un jeton expiré vaut « pas de session »**, mais reste stocké. Cela permet de distinguer « jamais connecté » et « session expirée ».
- **Les onglets se suivent** : le navigateur signale un changement de stockage aux autres onglets, et le module écoute.

**Un détail indispensable.** Le résultat du décodage est gardé : le même jeton rend toujours le **même objet**. React compare les objets
par identité ; un nouvel objet à chaque lecture provoquerait une boucle d'affichage sans fin.

`signIn()` répond `false` au lieu de planter, si le jeton est illisible ou si le navigateur refuse d'enregistrer.

### `useAuthSession.ts` _(nouveau)_

Trois hooks de quelques lignes, sur `useSyncExternalStore` : l'outil de React pour suivre une donnée qui vit en dehors de lui.

### `makeJwt.ts` _(nouveau)_

Fabrique de faux jetons pour les tests, non signés. Le front ne vérifie jamais la signature, il lit.

## Les tests

| Test                                       | Ce qu'il prouve                      |
| ------------------------------------------ | ------------------------------------ |
| même objet tant que le jeton ne change pas | pas de boucle                        |
| connexion et déconnexion redessinent       | le défaut de l'ancienne bibliothèque |
| autre onglet                               | la session suit                      |
| jeton sans rôles, ou illisible             | refusé, rien n'est enregistré        |

## À savoir

Lire un jeton n'est pas le vérifier. Le front s'en sert pour l'affichage ; c'est toujours l'API qui décide.

---

[← précédent](2026-12-20-1731-document-the-tailwind-4-setup.md) · [index](README.md) · [suivant →](2026-12-20-1802-add-requireauthoutlet-to-replace-react-auth-kits-authoutlet.md)
