# Réparer le menu après un changement de langue

> `8c92f12` · _Derive CategoryMenu roots instead of copying them into state_
> dimanche 6 décembre 2026, 09:28 · 3 fichiers, +168 −39 · sur `main`

## En bref

Changer de langue recharge la liste. Le menu oubliait alors les sous-catégories, mais croyait la branche toujours ouverte : elle
ne les redemandait jamais.

Les racines sont maintenant calculées à chaque affichage. Seules les sous-catégories chargées sont gardées, et oubliées avec
l'ancienne liste.

## Les tests

Un test reproduit la panne.

---

[← précédent](2026-12-06-0917-extract-pageheader-from-the-about-and-contact-pages.md) · [index](README.md) · [suivant →](2026-12-06-0929-derive-the-token-status-from-the-url-and-the-check-mutation.md)
