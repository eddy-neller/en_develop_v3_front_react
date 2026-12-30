# Ne tester que ce qui change avant un commit

> `2e37cfa` · _Run only related tests before a commit, on 5 workers_
> samedi 26 décembre 2026, 15:59 · 6 fichiers, +22 −8 · sur `main`

## Le changement

Le hook lance les types et les tests liés aux fichiers. Vitest se limite à cinq processus.

## À retenir

La suite complète ne tourne donc plus qu'avant l'envoi, avec `/livrer`.

---

[← précédent](2026-12-26-1550-explain-the-slow-start-of-the-e2e-suite-on-wsl.md) · [index](README.md) · [suivant →](2026-12-26-1612-document-the-rules-of-hooks.md)
