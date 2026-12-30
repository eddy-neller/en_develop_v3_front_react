# Protéger le jeton et l'adresse de retour

> `2e46de5` · _Guard the auth invariants with unit tests_
> dimanche 20 décembre 2026, 20:45 · 6 fichiers, +132 −8 · sur `main`

## Le changement

| Risque                                                     | Protection                                      |
| ---------------------------------------------------------- | ----------------------------------------------- |
| le jeton part vers un autre site                           | il n'est joint qu'aux demandes vers notre API   |
| après connexion, renvoi vers un autre site (`//piege.com`) | adresse refusée                                 |
| un cache privé oublié à la déconnexion                     | un test trouve tout seul les nouvelles familles |

---

[← précédent](2026-12-20-2022-document-the-session-store-that-replaces-react-auth-kit.md) · [index](README.md) · [suivant →](2026-12-20-2106-add-a-playwright-end-to-end-suite-for-the-auth-session.md)
