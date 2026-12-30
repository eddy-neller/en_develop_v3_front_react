# Montrer où une recherche de Testing Library échoue

> `76a6e6b` · _Show where a Testing Library query fails_
> lundi 28 décembre 2026, 16:48 · 2 fichiers, +21 −16 · sur `main`

## Le changement : `src/setupTests.ts`

Quand un test cherche un élément absent, Testing Library affiche toute la page. Le projet raccourcissait ce texte à
une ligne, mais remplaçait aussi la **pile d'appels** par le message :

```text
avant : Unable to find an element with the text: Save
après : Unable to find an element with the text: Save
        ❯ src/features/…/MonTest.test.tsx:42
```

Autre effet : deux échecs différents avec le même message étaient regroupés en un seul par Vitest.

Deux détails font marcher la nouvelle version :

- `Error.captureStackTrace(error, getElementError)` retire cette fonction de la pile : la première ligne est
  alors celle du test ;
- `error.name = "TestingLibraryElementError"` : `findBy*` et `waitFor` reconnaissent leurs erreurs à ce nom, et
  leur donnent la pile du test au lieu de celle de leur minuteur.

---

[← précédent](2026-12-28-1638-restore-the-spies-before-each-test.md) · [index](README.md) · [suivant →](2026-12-28-1651-give-each-page-test-its-own-query-cache.md)
