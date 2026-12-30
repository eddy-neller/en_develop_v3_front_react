# Proposer un partenaire avec son image

> `0e2c2e7` · _Let a member send the image of a proposed partner_
> jeudi 24 décembre 2026, 19:22 · 18 fichiers, +406 −52

## En bref

Un membre pouvait proposer un partenaire, mais pas son image. Or l'API refuse de publier sans image. La proposition restait donc bloquée,
sauf si un administrateur en cherchait une.

L'envoi se fait en deux temps, et c'est là toute la difficulté :

```text
1. enregistrer la proposition  → réussi
2. envoyer l'image             → échoué …  et maintenant ?
```

Recommencer du début serait refusé : le titre est déjà pris, par la proposition qu'on vient de créer.

## Fichier par fichier

### `src/features/Partner/components/PartnerAddForm.tsx`

Le formulaire retient la proposition enregistrée. Si l'image échoue, les autres champs se **verrouillent** et le bouton devient « Envoyer
l'image ». Un nouvel essai ne renvoie que l'image.

L'aperçu utilise une adresse temporaire du navigateur (`blob:`). Elle est rendue à la fermeture, sinon l'image resterait en mémoire.

### `schemas/partner.ts`

Les règles de l'API, vérifiées avant l'envoi : obligatoire, PNG ou JPEG, 2 Mo, 1280 × 960 au plus, et lisible. Il faut **ouvrir** l'image
pour connaître ses dimensions ; la vérification est donc asynchrone.

### `usePartners.ts`, `lib/api/partners.ts`

L'envoi du fichier, puis la mise à jour des données déjà affichées.

### `src/lib/utils/image.ts` _(déplacé)_

L'outil de mesure servait à la bannière du profil. Il a maintenant deux utilisateurs, donc une place commune.

## Les tests

| Test                         | Ce qu'il prouve                            |
| ---------------------------- | ------------------------------------------ |
| l'image échoue, puis réussit | la proposition n'est créée qu'**une** fois |
| chaque règle du fichier      | un message par cas, avant tout envoi       |
| mise à jour des données      | l'image apparaît sur la fiche              |

## La dépendance

Il faut que `service_community` accepte l'image d'un membre pour sa propre proposition en attente. Le changement est sur la branche
`feat/partner-owner-image` : il doit être livré avant.

---

[← précédent](2026-12-24-1918-align-the-partner-cards-with-a-4-3-thumbnail.md) · [index](README.md) · [suivant →](2026-12-24-2014-make-the-survey-answer-circles-visible.md)
