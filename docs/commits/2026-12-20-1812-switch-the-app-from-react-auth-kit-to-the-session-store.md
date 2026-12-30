# Basculer sur notre gestion de session

> `a7ecb2b` · _Switch the app from react-auth-kit to the session store_
> dimanche 20 décembre 2026, 18:12 · 40 fichiers, +339 −1505 · sur `main`

## Ce qui change pour l'utilisateur

- Un jeton refusé renvoie aussitôt à la connexion. Avant, la page restait affichée.
- Se connecter ou se déconnecter dans un onglet vaut pour tous.

## À retenir

La clé de rangement est la même : personne n'est déconnecté par la mise à jour.

---

[← précédent](2026-12-20-1802-add-requireauthoutlet-to-replace-react-auth-kits-authoutlet.md) · [index](README.md) · [suivant →](2026-12-20-1814-derive-the-casl-ability-from-the-session.md)
