# Déclarer ce qu'un effet utilise

> `f2fe381` · _Declare mutate in token check effect dependencies_
> dimanche 13 décembre 2026, 08:28 · 2 fichiers, +10 −6 · sur `main`

## Le changement

L'effet n'utilise plus que `mutate`, qui ne change jamais. L'objet `mutation` entier change à chaque affichage.

---

[← précédent](2026-12-13-0828-rename-renderhooktest-option-to-usehook.md) · [index](README.md) · [suivant →](2026-12-13-0829-enable-react-hooks-lint-rules.md)
