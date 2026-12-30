# Suivre un vote fait dans un autre onglet

> `6f7bead` · _Read the survey vote status through an external store_
> samedi 26 décembre 2026, 15:00 · 2 fichiers, +89 −11 · sur `main`

## En bref

Le composant lisait la mémoire du navigateur pendant son affichage. Le compilateur de React gardait la première réponse. Et si la
lecture était interdite, la carte plantait.

Le vote passe maintenant par une source que React sait suivre. S'il ne peut pas être enregistré, il vaut pour la visite.

---

[← précédent](2026-12-26-1459-hide-the-spinner-of-a-busy-button-from-screen-readers.md) · [index](README.md) · [suivant →](2026-12-26-1507-keep-relative-dates-moving-while-a-page-stays-open.md)
