# Expliquer un refus de connexion

> `c5983e0` · _Explain why a sign-in was refused_
> dimanche 20 décembre 2026, 22:23 · 2 fichiers, +112 −10 · sur `main`

## Le changement : `useLogin.ts`

| Réponse                      | Message                     |
| ---------------------------- | --------------------------- |
| 401                          | identifiants invalides      |
| 403                          | compte non activé           |
| 423                          | compte verrouillé           |
| autre (trop d'essais, panne) | le message habituel du site |

---

[← précédent](2026-12-20-2219-correct-the-logout-revocation-gap-in-check-auth.md) · [index](README.md) · [suivant →](2026-12-20-2238-upgrade-react-helmet-async-to-3-2.md)
