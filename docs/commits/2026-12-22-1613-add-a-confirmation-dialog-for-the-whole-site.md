# Une seule boîte de confirmation pour tout le site

> `bf2386c` · _Add a confirmation dialog for the whole site_
> mardi 22 décembre 2026, 16:13 · 9 fichiers, +449 −9

## En bref

`window.confirm` affiche une boîte dessinée par le navigateur : elle ignore le thème sombre, bloque toute la page et se présente avec le
nom du serveur. Le site a maintenant la sienne, et tous les écrans la partagent.

```text
écran → await confirm({ title })  → la boîte s'ouvre → la personne répond → vrai ou faux
```

L'appel garde la même forme qu'avant. Remplacer l'ancienne revient à ajouter `await`.

## Fichier par fichier

### `src/contexts/ConfirmContext.tsx` _(nouveau)_

`ConfirmProvider` affiche **une seule** boîte, placée une fois dans `App.tsx`. `useConfirm()` rend la fonction qui pose la question.

Le mécanisme : la fonction rend une promesse, et garde de côté de quoi la conclure. Le clic sur un bouton la conclut. Trois détails :

- **Échap vaut non.** Fermer la boîte sans répondre est un refus, jamais un accord.
- **Une seconde question annule la première.** Sinon, l'écran qui attendait la première réponse attendrait pour toujours.
- **Le texte reste pendant la fermeture.** Effacé tout de suite, la boîte se viderait sous les yeux pendant l'animation.

`destructive` passe le bouton en rouge. `confirmLabel` nomme l'action : « Supprimer » est plus clair que « Confirmer ».

### `src/components/ui/alert-dialog.tsx` _(nouveau)_

L'habillage de la boîte. Écrit à la main : l'outil habituel s'est arrêté en voulant écraser `button.tsx`.

### `renderComponent.tsx`, `renderPage.tsx`

Les outils de test montent la boîte. Un test clique donc sur ses vrais boutons.

## Les tests

| Test                      | Ce qu'il prouve                              |
| ------------------------- | -------------------------------------------- |
| accepter, refuser, Échap  | les trois réponses                           |
| question laissée ouverte  | elle vaut un refus, et la seconde fonctionne |
| hors du `ConfirmProvider` | une erreur claire, pas un clic sans effet    |

## Ce que ce commit ne fait pas

Aucun écran ne l'utilise encore : il reste huit appels à `window.confirm`. Ils sont remplacés dans les huit minutes qui suivent, un module
par commit (`a34d8b3` à `e35a626`). La règle est écrite dans `AGENTS.md`, mais aucun contrôle automatique n'empêche un retour en arrière.

---

[← précédent](2026-12-22-1514-confirm-the-batch-actions-of-the-mailbox.md) · [index](README.md) · [suivant →](2026-12-22-1615-confirm-the-mailbox-actions-in-the-site-dialog.md)
