# Ne pas insister quand l'API dit non

> `5472a29` · _Stop retrying requests the API refused_
> mercredi 23 décembre 2026, 19:00 · 3 fichiers, +81 −2

## En bref

La bibliothèque de requêtes réessaie trois fois après un échec, en attendant 1, 2 puis 4 secondes. C'est utile pour une coupure. C'est
inutile pour un refus :

```text
Sujet supprimé   404 … 1 s … 404 … 2 s … 404 … 4 s … 404 → enfin l'erreur
```

Quatre requêtes identiques, sept secondes d'attente, pour une réponse connue dès la première.

## Fichier par fichier

### `src/lib/api/queryClient.ts` _(nouveau)_

```ts
const status = error.response?.status;
return status === undefined || status >= 500;
```

| Échec                          | On réessaie ?                          |
| ------------------------------ | -------------------------------------- |
| pas de réponse (réseau)        | oui                                    |
| 5xx (le serveur a un problème) | oui                                    |
| 401, 403, 404, 422             | non, la réponse serait la même         |
| 429 (trop de requêtes)         | non : insister prolongerait le blocage |
| erreur dans notre propre code  | non                                    |

Le nombre d'essais et les délais ne changent pas.

### `src/main.tsx`

Le réglage sort de ce fichier. Il s'y trouvait au milieu du démarrage de l'application, impossible à tester.

## Les tests

| Test                                                    | Ce qu'il prouve                                    |
| ------------------------------------------------------- | -------------------------------------------------- |
| chaque code de refus                                    | aucun nouvel essai                                 |
| coupure et erreur du serveur                            | trois essais, puis on arrête                       |
| `should show a missing resource after a single request` | le résultat final : **une** requête, puis l'erreur |

Le dernier passe par la vraie bibliothèque. Les autres testent la règle ; lui prouve qu'elle est bien branchée.

## Ce qui n'a pas changé

Les **écritures** (envoyer, supprimer) ne sont pas concernées. La bibliothèque ne les réessaie pas d'elle-même, et c'est heureux :
renvoyer un message pourrait le créer deux fois.

---

[← précédent](2026-12-23-1859-load-translations-with-the-page-that-uses-them.md) · [index](README.md) · [suivant →](2026-12-23-1903-reuse-data-read-less-than-30-seconds-ago.md)
