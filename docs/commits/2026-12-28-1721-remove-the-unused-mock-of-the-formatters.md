# Retirer la copie inutilisée des fonctions de formatage

> `5502225` · _Remove the unused mock of the formatters_
> lundi 28 décembre 2026, 17:21 · 2 fichiers, +5 −74 · sur `main`

## Le changement : `mockFunctionHelper.ts` _(supprimé)_

Ce fichier recopiait les fonctions qui formatent dates, durées et tailles, pour les tests. Aucun test ne
l'importait.

`AGENTS.md` en tire une règle : ne jamais remplacer ces fonctions par une copie, sinon c'est la copie que l'on
teste. Pour un texte qui dépend de l'heure, on règle l'horloge du test (`vi.setSystemTime`).

---

[← précédent](2026-12-28-1713-check-that-every-member-page-is-closed-to-guests.md) · [index](README.md) · [suivant →](2026-12-28-1733-lint-the-tests-with-the-community-rules.md)
