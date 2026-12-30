# Tester les appels à l'API de six modules

> `7c55917` · _Test the API calls of the six uncovered modules_
> lundi 28 décembre 2026, 16:01 · 6 fichiers, +543 −0 · sur `main`

## En bref

Les tests des composants remplacent les fonctions qui appellent l'API par des fausses. C'est voulu : un composant
ne se teste pas à travers le réseau. Mais pour six modules, **personne** ne testait ces fonctions elles-mêmes. Une
faute de frappe dans une adresse serait passée jusqu'en production.

Aucun code de l'application ne change.

## Les tests

Un cran plus bas que d'habitude : c'est `httpClient` (Axios) qui est remplacé, pas la fonction.

| Fichier                         | Exemple de ce qui est vérifié                                         |
| ------------------------------- | --------------------------------------------------------------------- |
| `Auth/…/auth.test.ts`           | l'e-mail est nettoyé de ses espaces, le mot de passe **jamais**       |
| `ContactForm/…/contact.test.ts` | l'adresse et le contenu envoyé                                        |
| `Mailbox/…/mailbox.test.ts`     | pages, compteur par état, plusieurs messages à la fois                |
| `Shop/…/cart.test.ts`           | modifier une ligne n'envoie que la quantité                           |
| `User/…/member.test.ts`         | une recherche vide n'est pas envoyée ; la bannière part en formulaire |
| `User/…/user.test.ts`           | compte, mot de passe, avatar                                          |

## À retenir

`refreshToken` est laissé de côté exprès : personne ne l'appelle, et il envoie un champ mal nommé. Le commit
suivant le supprime.

---

[← précédent](2026-12-27-1452-ask-before-leaving-a-form-that-has-been-started.md) · [index](README.md) · [suivant →](2026-12-28-1603-remove-the-unused-refreshtoken-call-and-fix-the-login-type.md)
