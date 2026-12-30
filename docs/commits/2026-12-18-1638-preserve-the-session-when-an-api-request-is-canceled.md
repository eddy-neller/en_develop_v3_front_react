# Ne plus déconnecter pour une demande annulée

> `d2e0b76` · _Preserve the session when an API request is canceled_
> vendredi 18 décembre 2026, 16:38 · 2 fichiers, +96 −3 · sur `main`

## En bref

Quitter une page annule ses demandes en cours. Le code prenait cette annulation pour un jeton refusé et déconnectait.

## Les tests

| Cas                                       | Session             |
| ----------------------------------------- | ------------------- |
| demande annulée, avant ou pendant l'envoi | gardée              |
| jeton vraiment expiré                     | fermée, comme avant |

---

[← précédent](2026-12-14-1608-move-the-shop-after-the-modules-in-the-navbar-and-home-page.md) · [index](README.md) · [suivant →](2026-12-18-1650-share-the-community-detail-card-layout.md)
