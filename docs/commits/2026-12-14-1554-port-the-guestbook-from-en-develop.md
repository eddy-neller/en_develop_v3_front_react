# Reprendre le livre d'or

> `a5670b4` · _Port the guestbook from en_develop_
> lundi 14 décembre 2026, 15:54 · 31 fichiers, +1445 −16 · sur `main`

## En bref

`/guestbook` liste les messages, six par page. Tout le monde peut signer, sans compte.

## Fichier par fichier

- `SignatureList.tsx` _(nouveau)_ : la page est dans l'adresse (`?page=2`), on peut donc la partager.
- `SignatureCard.tsx` _(nouveau)_ : un long message est replié derrière « Voir plus ».
- `SignatureAddForm.tsx` _(nouveau)_ : les limites sont celles du serveur.
- `navItems.ts` : le menu des modules apparaît.

---

[← précédent](2026-12-14-1553-share-the-pagination-header-reader-across-features.md) · [index](README.md) · [suivant →](2026-12-14-1607-port-the-portfolio-from-en-develop.md)
