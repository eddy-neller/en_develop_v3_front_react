# Vérifier un lien de mot de passe avec une requête

> `d60dda2` · _Check the password reset token with a query_
> samedi 26 décembre 2026, 16:30 · 5 fichiers, +131 −54 · sur `main`

## Le changement

`usePasswordResetToken.ts` _(nouveau)_. En cas de coupure, il réessaie. La vérification n'a lieu qu'une fois : relancée, elle
pourrait retirer le formulaire pendant la saisie.

---

[← précédent](2026-12-26-1626-redirect-during-render-on-the-auth-success-pages.md) · [index](README.md) · [suivant →](2026-12-26-1643-reload-the-page-through-a-helper-the-tests-can-mock.md)
