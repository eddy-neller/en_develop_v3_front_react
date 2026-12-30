# Laisser les gestionnaires de mots de passe travailler

> `d7528a1` · _Let password managers fill and save the passwords_
> dimanche 27 décembre 2026, 12:58 · 10 fichiers, +64 −23 · sur `main`

## Le changement

- Deux champs cachés servaient de leurre. Rien ne les lisait : ils partent.
- `PasswordInput` exige de dire si le mot de passe est actuel ou nouveau.
- L'e-mail est marqué comme identifiant. Sinon, c'est le pseudo qui pouvait être retenu.

---

[← précédent](2026-12-27-1250-link-the-field-hints-to-their-fields.md) · [index](README.md) · [suivant →](2026-12-27-1303-say-why-a-contact-action-was-refused.md)
