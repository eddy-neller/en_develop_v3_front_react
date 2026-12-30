# Corriger le script de ménage

> `bd6fe0c` · _Report branches open in a worktree in the cleanup script_
> mardi 22 décembre 2026, 18:13 · 2 fichiers, +28 −7 · sur `main`

## Le changement : `menage.sh`

Git met un `+` devant une branche ouverte dans un autre dossier de travail. Le script la signale et ne la supprime jamais : elle
peut servir à une autre session.

---

[← précédent](2026-12-22-1813-share-the-member-directory-picker-between-features.md) · [index](README.md) · [suivant →](2026-12-22-1814-let-the-author-pick-recipients-from-the-member-directory.md)
