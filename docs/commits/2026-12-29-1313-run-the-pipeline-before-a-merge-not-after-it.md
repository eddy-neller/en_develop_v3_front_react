# Lancer la pipeline avant un merge, pas après

> `9556c05` · _Run the pipeline before a merge, not after it_
> mardi 29 décembre 2026, 13:13 · 4 fichiers, +18 −14 · sur `main`

## En bref

Un merge dans ce projet est une « avance rapide » : `main` reçoit exactement le commit de la branche, sans commit de
fusion. La pipeline de la merge request a donc déjà testé ce commit. En relancer une sur `main` refaisait le même
travail.

## Fichier par fichier

### `.gitlab-ci.yml`

```yaml
# rien après un push sur main
- if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH && $CI_PIPELINE_SOURCE == "push"
  when: never
# mais main reste possible à la main
- if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
```

L'ordre compte : GitLab applique la première règle qui correspond. La seconde a perdu sa condition `changes`. Lancée
à la main, la pipeline doit partir même si le dernier commit ne touche que de la documentation.

### Le skill `livrer`

Il n'a plus à annuler de pipeline sur `main` après un merge : `SKILL.md` et `cancel-pipelines.sh` sont simplifiés.

### `AGENTS.md`

La mesure de couverture ne tourne que sur `main`. Elle se lance donc maintenant à la main
(`glab ci run -b main`).

---

[← précédent](2026-12-28-1923-use-the-generated-types-for-the-api-responses.md) · [index](README.md) · [suivant →](2026-12-30-2018-require-a-page-for-every-commit-before-a-push.md)
