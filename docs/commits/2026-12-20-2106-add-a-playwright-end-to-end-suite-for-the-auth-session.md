# Tester la session dans un vrai navigateur

> `34dfb1f` · _Add a Playwright end-to-end suite for the auth session_
> dimanche 20 décembre 2026, 21:06 · 17 fichiers, +775 −4 · sur `main`

## En bref

Le faux navigateur des tests ne sait pas ouvrir deux onglets, ni parler au vrai serveur. Cette suite le fait. Elle demande la
pile PHP en marche.

## Les tests

| Cas                            | Ce qu'il prouve                             |
| ------------------------------ | ------------------------------------------- |
| visiteur sur une page réservée | renvoyé, et l'API n'est même pas interrogée |
| jeton expiré ou refusé         | oublié                                      |
| deux onglets                   | l'un suit l'autre                           |
| changement de compte           | rien du précédent                           |

Chaque garde a été cassée exprès, pour vérifier que les tests le voient.

---

[← précédent](2026-12-20-2045-guard-the-auth-invariants-with-unit-tests.md) · [index](README.md) · [suivant →](2026-12-20-2113-add-a-check-auth-skill-for-the-fronts-auth-security.md)
