# Prévenir avant de perdre ce qu'on écrit

> `1714258` · _Ask before leaving a form that has been started_
> dimanche 27 décembre 2026, 14:52 · 26 fichiers, +485 −31

## En bref

Écrire un long message, toucher un lien par erreur, et tout était perdu. Neuf formulaires posent maintenant la question.

Il y a trois façons de quitter une page, et elles ne se retiennent pas pareil :

| Départ                              | Qui demande                                                         |
| ----------------------------------- | ------------------------------------------------------------------- |
| lien, bouton retour                 | le site, avec sa propre boîte                                       |
| rechargement, onglet fermé          | le navigateur, avec **son** message : aucun site ne peut le changer |
| redirection du site (session finie) | personne : on ne peut pas refuser                                   |

## Fichier par fichier

### `src/lib/navigation/useUnsavedChanges.ts` _(nouveau)_

Tout est là. Un formulaire lui dit s'il a été commencé, et il s'occupe du reste. Les points délicats :

- **Un remplacement passe toujours.** Une session qui expire renvoie à la connexion. Bloquer laisserait la personne sur une page qui ne
  fonctionne plus.
- **Une ancre ne quitte pas la page**, un paramètre d'adresse peut-être : `?edit` ferme le formulaire du profil. On compare donc
  l'adresse sans l'ancre.
- **Deux départs de suite.** Si un second clic arrive pendant la question, seule la réponse à la dernière compte.

**Le piège de la sauvegarde.** Juste après un envoi réussi, le formulaire est encore « modifié ». La redirection vers le message envoyé
demanderait donc confirmation. Le hook rend sa propre fonction pour naviguer, la seule qui ne pose pas de question :

```ts
const navigateAfterSave = useUnsavedChanges(isDirty);
```

### Les neuf formulaires

Contact, sujet et réponse du forum, livre d'or, messagerie, commentaire, partenaire, adresse, profil : deux ou trois lignes chacun.

`ContactForm.tsx` reçoit en plus des valeurs de départ. Sans elles, le formulaire ne sait pas dire correctement s'il a été touché.

### `e2e/forms/unsaved.spec.ts` _(nouveau)_

Le bouton retour et le message du navigateur n'existent pas dans les tests rapides. Ils sont vérifiés dans un vrai Chromium.

## Les tests

| Test                                | Ce qu'il prouve                                                       |
| ----------------------------------- | --------------------------------------------------------------------- |
| refuser de partir                   | on reste, **avec le texte**, et la question revient au prochain essai |
| formulaire non commencé             | aucune question                                                       |
| après l'envoi                       | aucune question                                                       |
| session fermée dans un autre onglet | départ immédiat                                                       |
| un test par formulaire              | aucun n'a oublié le hook                                              |

## Ce qui est laissé de côté

La connexion, les mots de passe et les envois d'un seul fichier : on n'y perd presque rien. Un futur formulaire devra appeler le hook
lui-même ; la règle est dans `AGENTS.md`.

---

[← précédent](2026-12-27-1446-test-the-contact-api-calls-and-the-pending-profile-button.md) · [index](README.md) · [suivant →](2026-12-28-1601-test-the-api-calls-of-the-six-uncovered-modules.md)
