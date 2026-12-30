# Retrouver le volume en réactivant le son

> `1a59fb1` · _Bring the volume back when unmuting the jukebox_
> lundi 28 décembre 2026, 17:52 · 3 fichiers, +85 −3 · sur `main`

## En bref

Glisser le curseur jusqu'à zéro **enregistrait** zéro comme volume. Le bouton « Activer le son » changeait bien
d'aspect, mais rétablissait un volume de zéro.

Il faut donc retenir un niveau à retrouver. Lequel ? Pas le dernier entendu :

```text
80 % → 60 % → 30 % → 5 % → 0      le curseur passe par toutes les valeurs
                      └ dernier niveau entendu : presque muet
└ niveau d'avant le geste : celui qu'on veut retrouver
```

## Fichier par fichier

### `src/features/Jukebox/hooks/useJukeboxPlayer.ts`

- `volumeBeforeRef` retient le niveau **au début du geste**. C'est une `ref`, car il ne s'affiche pas.
- `volume` ne vaut plus jamais 0 : le silence est porté par `muted`.
- Le son est coupé **avant** de remonter le niveau, sinon on l'entendrait un instant.

### `src/features/Jukebox/components/JukeboxPlayerBar.tsx`

Le curseur signale le début d'un geste, à la souris comme au clavier. Une touche maintenue envoie beaucoup
d'événements, mais ne compte que pour **un** geste (`event.repeat`).

## Les tests

Le retour au niveau d'avant, la touche maintenue, et le curseur qu'on remonte.

---

[← précédent](2026-12-28-1742-test-the-volume-progress-and-pause-of-the-jukebox.md) · [index](README.md) · [suivant →](2026-12-28-1827-align-the-fixtures-and-the-user-type-with-the-api.md)
