# Ajouter un contrôle de sécurité de la connexion

> `2bdc813` · _Add a check-auth skill for the front's auth security_
> dimanche 20 décembre 2026, 21:13 · 4 fichiers, +507 −0 · sur `main`

## Le changement

Un script lance tout et écrit un rapport. Le premier n'a trouvé aucune faute, mais note deux limites connues : le jeton est
dans `localStorage`, et se déconnecter ne l'annule pas côté serveur (il expire en 15 minutes).

---

[← précédent](2026-12-20-2106-add-a-playwright-end-to-end-suite-for-the-auth-session.md) · [index](README.md) · [suivant →](2026-12-20-2118-show-the-data-loading-spinner-fullscreen-on-every-page.md)
