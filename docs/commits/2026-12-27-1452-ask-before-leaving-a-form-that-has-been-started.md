# Prévenir avant de perdre un texte commencé

> `1714258` · _Ask before leaving a form that has been started_
> dimanche 27 décembre 2026, 14:52 · 26 fichiers, +485 −31 · sur `main`

## En bref

Quitter un formulaire entamé ouvre la boîte de confirmation du site. En fermant l'onglet, c'est le message du navigateur, seul
permis dans ce cas.

## Comment ça marche

`useUnsavedChanges.ts` _(nouveau)_ rend une fonction `navigate`, à utiliser après l'enregistrement : elle seule passe sans
question. Les redirections du site, comme une session qui se termine, passent aussi.

Neuf formulaires sont couverts. Connexion, mot de passe et envoi d'un seul fichier s'en passent.

---

[← précédent](2026-12-27-1446-test-the-contact-api-calls-and-the-pending-profile-button.md) · [index](README.md) · [suivant →](2026-12-28-1601-test-the-api-calls-of-the-six-uncovered-modules.md)
