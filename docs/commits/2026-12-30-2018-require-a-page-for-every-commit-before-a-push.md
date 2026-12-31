# Exiger une page par commit avant de pousser

> `0fa8597` · _Require a page for every commit before a push_
> mercredi 30 décembre 2026, 20:18 · 2 fichiers, +26 −2

## En bref

Les pages de `docs/commits/` ont d'abord été écrites d'un coup, pour toute l'année 2026. Sans règle, les commits suivants n'en
auraient pas eu : deux sont arrivés le soir même.

Désormais, la page fait partie du travail. Elle s'écrit une fois les commits faits, avec le skill `/explain-changes`, sans
attendre qu'on la demande.

## Le changement

| Fichier                          | Ce qu'il dit                                                                                                                              |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md`                      | la règle, en anglais comme le reste du fichier : chaque commit a sa page, et celles d'une branche partent ensemble dans un dernier commit |
| `.claude/skills/livrer/SKILL.md` | le contrôle : `/livrer` ne pousse pas s'il manque une page                                                                                |

## Pourquoi vérifier juste avant de pousser

Avant un merge, la branche est souvent replacée au bout de `main` (un « rebase »). Git donne alors un nouveau hash à chaque
commit, et les pages citeraient l'ancien. Le contrôle passe donc **après** ce rebase, et `pages.py sync` remet les bons hash.

## À retenir

- Un commit qui ne touche que `docs/commits/` n'a pas de page. Sinon, chaque page en demanderait une autre.
- Le contrôle est dans `/livrer`, pas dans un hook de Git. Un `git push` lancé à la main n'est pas vérifié.
- Le script `pages.py` vit avec le skill, dans le dossier personnel `~/.claude/`, et non dans ce dépôt.

---

[← précédent](2026-12-29-1313-run-the-pipeline-before-a-merge-not-after-it.md) · [index](README.md) · [suivant →](2026-12-31-1754-keep-the-page-of-a-commit-inside-that-commit.md)
