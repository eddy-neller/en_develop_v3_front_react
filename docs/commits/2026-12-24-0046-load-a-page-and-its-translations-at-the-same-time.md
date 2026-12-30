# Le code et les textes partent ensemble

> `7c99541` · _Load a page and its translations at the same time_
> jeudi 24 décembre 2026, 00:46 · 6 fichiers, +312 −67

## En bref

Depuis la veille, chaque page arrive à la demande (`65911f6`), et ses textes aussi (`711f644`). Mais l'un **après** l'autre : c'est en
s'affichant que la page découvrait qu'il lui manquait ses textes.

```text
Avant   code ─────► textes ─────► affichage
Après   code ─────►
        textes ───► affichage
```

Mesuré avec une seconde de latence simulée :

|                           | Avant | Après |
| ------------------------- | ----- | ----- |
| premier clic sur une page | 2 s   | 1 s   |
| accueil                   | 4,3 s | 2,3 s |

## Fichier par fichier

### `src/lib/utils/lazyPage.ts` _(nouveau)_

```ts
Promise.all([load(), i18n.loadNamespaces(namespaces)]);
```

`page()` reçoit maintenant la page **et** le nom de ses textes, et demande tout d'un coup.

### `src/routes.tsx`

Chaque route déclare ses textes. C'est une information en double, puisque la page les demande aussi. Le doublon est sans danger : un nom
**oublié** ne casse rien, la page attend comme avant. Elle est seulement plus lente.

L'accueil est particulier. Son code est déjà dans le fichier principal ; seuls ses textes restent à demander.

## Les tests

| Test                                  | Ce qu'il prouve                                     |
| ------------------------------------- | --------------------------------------------------- |
| textes demandés sans attendre le code | le parallélisme, qui est tout l'objet du commit     |
| code introuvable                      | l'erreur arrive bien à la page d'erreur             |
| `routes.test.tsx`                     | chaque page déclare des textes, et ils **existent** |

Le dernier attrape une faute de frappe dans un nom. Il ne vérifie pas que la liste est complète : cet oubli-là ne se verrait qu'à la
montre.

## À retenir

Deux améliorations justes, faites séparément, avaient créé une attente en cascade. On ne la voit pas sur un poste de développement, où
tout répond en quelques millisecondes : il a fallu simuler une connexion lente.

---

[← précédent](2026-12-24-0027-declare-the-page-in-the-language-it-is-shown-in.md) · [index](README.md) · [suivant →](2026-12-24-0048-show-a-progress-bar-while-a-page-loads.md)
