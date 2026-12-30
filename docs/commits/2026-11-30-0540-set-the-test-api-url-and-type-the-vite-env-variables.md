# Donner aux tests leur propre adresse d'API

> `859148b` · _Set the test API URL and type the Vite env variables_
> lundi 30 novembre 2026, 05:40 · 6 fichiers, +38 −18 · sur `main`

## Le changement

`vitest.config.ts` fixe `/api`. `vite-env.d.ts` déclare les deux variables, qui n'ont plus besoin d'être converties.

---

[← précédent](2026-11-30-0515-run-the-type-check-as-its-own-ci-job.md) · [index](README.md) · [suivant →](2026-11-30-0550-default-vite-api-url-to-api-in-the-env-template.md)
