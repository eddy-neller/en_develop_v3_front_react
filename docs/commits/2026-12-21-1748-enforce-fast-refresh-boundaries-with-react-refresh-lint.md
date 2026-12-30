# Garder l'état pendant le développement

> `524b4a5` · _Enforce Fast Refresh boundaries with react-refresh lint_
> lundi 21 décembre 2026, 17:48 · 7 fichiers, +63 −29 · sur `main`

## Le changement

Un fichier de composant qui exporte aussi une fonction ne peut pas être mis à jour sur place. Une règle le signale. `quantity.ts`
_(nouveau)_ sort les bornes de `QuantityStepper`.

---

[← précédent](2026-12-21-1738-upgrade-eslint-to-10.md) · [index](README.md) · [suivant →](2026-12-21-1811-keep-form-fields-registered-across-react-hook-form-resets.md)
