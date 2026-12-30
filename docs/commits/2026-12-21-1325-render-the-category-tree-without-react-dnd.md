# Dessiner le menu des catégories soi-même

> `eae8b3f` · _Render the category tree without react-dnd_
> lundi 21 décembre 2026, 13:25 · 4 fichiers, +208 −346 · sur `main`

## En bref

Rien ne se déplaçait, mais chaque ligne pouvait être attrapée et lâchée n'importe où, sans effet.

`CategoryMenu.tsx` dessine maintenant ses listes. Dix-sept paquets partent.

## Les tests

| Cas             | Ce qu'il prouve                                   |
| --------------- | ------------------------------------------------- |
| ordre           | les catégories avec enfants d'abord, puis par nom |
| fermeture       | les enfants disparaissent                         |
| nom de la liste | annoncé une seule fois                            |

---

[← précédent](2026-12-21-1131-upgrade-typescript-to-6-0.md) · [index](README.md) · [suivant →](2026-12-21-1325-check-the-news-comment-routes-in-the-e2e-guards.md)
