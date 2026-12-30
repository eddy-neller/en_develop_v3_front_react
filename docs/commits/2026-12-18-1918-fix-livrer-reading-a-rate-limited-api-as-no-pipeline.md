# Corriger ce skill

> `6d13077` · _Fix livrer reading a rate-limited API as no pipeline_
> vendredi 18 décembre 2026, 19:18 · 2 fichiers, +37 −13 · sur `main`

## Le changement

Une réponse 429 était lue comme « aucun pipeline ». Il demande moins souvent, et échoue si la réponse est illisible.

---

[← précédent](2026-12-18-1902-add-the-livrer-skill-to-ship-front-changes.md) · [index](README.md) · [suivant →](2026-12-19-0959-give-the-recharts-container-a-size-in-jsdom-tests.md)
