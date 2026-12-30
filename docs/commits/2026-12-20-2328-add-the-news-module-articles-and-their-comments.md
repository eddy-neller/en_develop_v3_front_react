# Reprendre les actualités

> `d71ed97` · _Add the News module: articles and their comments_
> dimanche 20 décembre 2026, 23:28 · 43 fichiers, +2588 −2 · sur `main`

## En bref

`/news` liste les articles, six par page. Un membre commente, corrige et supprime, avec un aperçu.

## Fichier par fichier

- `ArticleCard.tsx` _(nouveau)_ : la même carte pour la liste et la page de l'article.
- `CommentList.tsx`, `CommentCard.tsx` _(nouveaux)_ : du plus ancien au plus récent.
- `CommentForm.tsx` _(nouveau)_ : ajouter ou corriger.

## Ce qui diffère de l'ancien site

Le service ne connaît ni l'avatar ni le rôle d'un auteur : on voit ses initiales.

---

[← précédent](2026-12-20-2320-read-the-signed-in-members-community-profile.md) · [index](README.md) · [suivant →](2026-12-20-2333-open-the-comment-form-without-waiting-for-the-profile.md)
