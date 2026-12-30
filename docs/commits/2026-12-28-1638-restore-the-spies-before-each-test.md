# Rétablir les fonctions espionnées avant chaque test

> `7623819` · _Restore the spies before each test_
> lundi 28 décembre 2026, 16:38 · 2 fichiers, +7 −0 · sur `main`

## Le changement : `vitest.config.ts`

`restoreMocks: true`. Un « espion » (`vi.spyOn`) enveloppe une vraie fonction pour compter ses appels. Laissé en
place par un test, il comptait aussi les appels du suivant : `Header.test.tsx` échouait dès que ses tests
tournaient dans un autre ordre.

`AGENTS.md` précise la limite : ce réglage ne touche pas aux `vi.fn()`. Une réponse réglée avec
`mockReturnValue` dure jusqu'à la fin du fichier.

---

[← précédent](2026-12-28-1613-plan-the-session-renewal-with-the-refresh-token.md) · [index](README.md) · [suivant →](2026-12-28-1648-show-where-a-testing-library-query-fails.md)
