# Réparer les pages « e-mail envoyé »

> `e213711` · _Pass the email to the auth success pages in navigation state_
> dimanche 6 décembre 2026, 10:32 · 7 fichiers, +77 −26 · sur `main`

## En bref

Depuis `aae7895`, ces pages cherchaient l'adresse dans la navigation. Les formulaires l'écrivaient ailleurs. La page ne trouvait
rien et renvoyait au formulaire.

Les formulaires passent maintenant l'adresse avec la navigation.

## Les tests

Deux tests font tout le trajet, du formulaire à la page de réussite.

---

[← précédent](2026-12-06-1019-document-render-time-state-adjustment-and-the-test-helpers.md) · [index](README.md) · [suivant →](2026-12-06-1032-document-lifting-shared-state-to-its-closest-common-owner.md)
