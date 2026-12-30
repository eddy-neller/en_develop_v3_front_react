# Ne plus cacher un message sous l'en-tête

> `a0eea04` · _Keep a linked forum post below the sticky header_
> mardi 22 décembre 2026, 11:40 · 1 fichier, +5 −1 · sur `main`

## Le changement : `PostList.tsx`

`overflow-hidden` faussait le calcul du navigateur. `overflow-clip` coupe les coins sans cet effet. Vérifié dans un navigateur :
les tests ne voient pas la mise en page.

---

[← précédent](2026-12-22-1138-go-back-to-the-page-of-an-edited-forum-post.md) · [index](README.md) · [suivant →](2026-12-22-1426-translate-the-close-button-of-dialogs-and-sheets.md)
