# Reprendre le forum

> `98e72a0` · _Port the forum from en_develop_
> lundi 21 décembre 2026, 23:09 · 56 fichiers, +4279 −11 · sur `main`

## En bref

On lit sans compte. Un membre ouvre un sujet et répond, avec un aperçu. Un modérateur ouvre, ferme, épingle, déplace et supprime.

## Fichier par fichier

- `CategoryBoard.tsx` _(nouveau)_ : une catégorie et ses forums, en tableau.
- `LastPost.tsx` _(nouveau)_ : le lien vers le dernier message, sur la bonne page (`?page=last`).
- `ForumPerms.tsx` _(nouveau)_ : dit au lecteur ce qu'il peut faire.

## Ce qui diffère de l'ancien site

Deux niveaux de catégories remplacent les catégories et les thèmes. Pas d'avatar ni de rôle sous un message : le service ne les
connaît pas.

---

[← précédent](2026-12-21-2257-port-the-member-mailbox-from-en-develop.md) · [index](README.md) · [suivant →](2026-12-22-1005-hide-the-cancel-action-on-accepted-sent-contact-requests.md)
