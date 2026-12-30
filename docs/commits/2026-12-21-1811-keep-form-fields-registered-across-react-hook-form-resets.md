# Permettre d'envoyer un second message

> `323b618` · _Keep form fields registered across react-hook-form resets_
> lundi 21 décembre 2026, 18:11 · 4 fichiers, +59 −2 · sur `main`

## En bref

Vider le formulaire comptait sur l'affichage suivant pour retrouver ses champs. Le compilateur de React, activé juste après
(`57a830a`), saute ce travail : les champs gardaient l'ancien texte et n'étaient plus lus.

L'option `keepFieldsRef` les vide sur place.

## Les tests

Deux envois de suite, pour le message de contact et pour une adresse.

---

[← précédent](2026-12-21-1748-enforce-fast-refresh-boundaries-with-react-refresh-lint.md) · [index](README.md) · [suivant →](2026-12-21-1812-restructure-uselogin-so-the-react-compiler-can-compile-it.md)
