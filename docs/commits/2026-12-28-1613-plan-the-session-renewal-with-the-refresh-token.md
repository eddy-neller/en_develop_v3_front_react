# Prévoir le renouvellement de la session

> `ddc63f3` · _Plan the session renewal with the refresh token_
> lundi 28 décembre 2026, 16:13 · 1 fichier, +50 −0 · sur `main`

## Le changement : `docs/plus-tard.md`

Un plan, pas du code. À la connexion, l'API donne deux jetons :

| Jeton             | Durée      | Ce que le front en fait |
| ----------------- | ---------- | ----------------------- |
| d'accès           | 15 minutes | il l'utilise            |
| de renouvellement | 30 jours   | il l'ignore             |

D'où « Session expirée » après un quart d'heure. Le chantier est reporté, car il touche plusieurs endroits et
demande une décision : **où garder le jeton de 30 jours ?**

- Dans un cookie `HttpOnly` (conseillé) : un script malveillant ne peut pas le lire, mais le back doit changer.
- Dans `localStorage`, comme `admin` : rien à changer au back, mais une faille donnerait accès au compte
  pendant 30 jours au lieu de 15 minutes.

Le plan liste aussi les pièges. Le principal : ce jeton ne sert **qu'une fois**. Deux onglets qui renouvellent en
même temps se déconnectent l'un l'autre.

---

[← précédent](2026-12-28-1603-remove-the-unused-refreshtoken-call-and-fix-the-login-type.md) · [index](README.md) · [suivant →](2026-12-28-1638-restore-the-spies-before-each-test.md)
