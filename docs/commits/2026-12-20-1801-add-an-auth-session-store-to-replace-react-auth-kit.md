# Écrire notre propre gestion de session

> `c540b69` · _Add an auth session store to replace react-auth-kit_
> dimanche 20 décembre 2026, 18:01 · 5 fichiers, +381 −0 · sur `main`

## En bref

La session est lue dans le jeton lui-même. Un jeton expiré vaut « déconnecté ». Les pages se mettent à jour à la connexion, à la
déconnexion, et quand un **autre onglet** change la session.

Rien ne l'utilise encore. `a7ecb2b` fait le changement.

---

[← précédent](2026-12-20-1731-document-the-tailwind-4-setup.md) · [index](README.md) · [suivant →](2026-12-20-1802-add-requireauthoutlet-to-replace-react-auth-kits-authoutlet.md)
