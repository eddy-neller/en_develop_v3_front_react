# Ne plus insister après un refus

> `5472a29` · _Stop retrying requests the API refused_
> mercredi 23 décembre 2026, 19:00 · 3 fichiers, +81 −2 · sur `main`

## Le changement

`queryClient.ts` _(nouveau)_ : seules une coupure réseau et une erreur du serveur méritent un nouvel essai.

---

[← précédent](2026-12-23-1859-load-translations-with-the-page-that-uses-them.md) · [index](README.md) · [suivant →](2026-12-23-1903-reuse-data-read-less-than-30-seconds-ago.md)
