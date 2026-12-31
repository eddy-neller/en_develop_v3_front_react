# La page d'un commit part dans ce commit

> _Keep the page of a commit inside that commit_
> jeudi 31 décembre 2026, 17:54 · 2 fichiers, +16 −12

## En bref

Les pages d'une branche partaient ensemble dans un dernier commit (`Explain …`). Le changement et son
explication étaient donc séparés. Maintenant, **chaque commit contient sa page**. La même règle vient d'être
posée dans `back_php`.

## Comment ça marche

On fait le commit, on écrit sa page, puis `pages.py add` l'y ajoute par `--amend`. Le hook de commit tourne donc
une seconde fois.

La page ne cite plus le hash de son commit : ajouter la page change ce hash, elle citerait toujours l'ancien.
Le script la retrouve autrement : c'est la page que le commit ajoute. Un rebase ne la rend donc plus périmée.

## Fichier par fichier

| Fichier                          | Ce qui change                                                                                        |
| -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `AGENTS.md`                      | la règle : la page rejoint son commit, jamais de commit à part                                       |
| `.claude/skills/livrer/SKILL.md` | la page s'écrit après chaque commit ; quoi faire si `check` répond « sans page » ou « page périmée » |

Le script `pages.py` vit dans `~/.claude/skills`, hors de ce dépôt.

## À retenir

- Les pages plus anciennes restent telles quelles, avec leur hash : leurs commits sont déjà sur `main`.
- Ajouter une page oubliée réécrit le commit. Sur une branche déjà poussée, il faut un force-push, donc un accord.

---

[← précédent](2026-12-30-2018-require-a-page-for-every-commit-before-a-push.md) · [index](README.md)
