# Quitter une page ne déconnecte plus

> `d2e0b76` · _Preserve the session when an API request is canceled_
> vendredi 18 décembre 2026, 16:38 · 2 fichiers, +96 −3

## En bref

Quand on quitte une page avant la fin de son chargement, le front **annule** la requête devenue inutile. C'est normal et invisible. Mais
une requête annulée n'a pas de réponse, et le code traitait « pas de réponse » comme un problème de session :

```text
Ouvrir « Partenaires », cliquer vite ailleurs → requête annulée → déconnecté
```

En développement, c'était pire. React y monte chaque page deux fois exprès, et annule donc la première requête à chaque fois.

## Fichier par fichier

### `src/lib/api/httpClient.ts`

```ts
if (axios.isCancel(error)) {
  return Promise.reject(error);
}
```

La vérification est placée **avant** toute autre. L'erreur est transmise telle quelle : React Query sait qu'une annulation n'est pas un
échec, et n'affiche rien.

### `httpClient.test.ts`

| Test                                               | Ce qu'il prouve                                          |
| -------------------------------------------------- | -------------------------------------------------------- |
| annulée avant l'envoi                              | la session reste, c'est le cas de React en développement |
| annulée pendant l'envoi                            | la session reste, c'est le cas d'un clic rapide          |
| `should still request logout for an expired token` | le témoin : un vrai refus ferme toujours la session      |

Sans le dernier, un code qui ne déconnecterait plus jamais passerait les deux premiers.

## Ce qui restait à corriger

Une **panne de réseau** avait le même effet : pas de réponse, donc déconnexion. Perdre le Wi-Fi dans un tunnel suffisait. Ce cas est
corrigé deux jours plus tard par `e664c5f`, qui pose la vraie règle : seule une réponse du serveur peut dire qu'une session est
refusée.

---

[← précédent](2026-12-14-1608-move-the-shop-after-the-modules-in-the-navbar-and-home-page.md) · [index](README.md) · [suivant →](2026-12-18-1650-share-the-community-detail-card-layout.md)
