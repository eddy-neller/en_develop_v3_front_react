# Rendre les tests trois fois plus rapides

> `862741c` · _Run the tests in Vitest's vmForks pool_
> samedi 26 décembre 2026, 16:48 · 2 fichiers, +12 −0 · sur `main`

## Le changement : `vitest.config.ts`

Le faux navigateur est préparé une fois par processus, et non par fichier. Un processus qui garde trop de mémoire est remplacé.

---

[← précédent](2026-12-26-1643-reload-the-page-through-a-helper-the-tests-can-mock.md) · [index](README.md) · [suivant →](2026-12-26-1651-bring-an-opened-category-back-on-screen.md)
