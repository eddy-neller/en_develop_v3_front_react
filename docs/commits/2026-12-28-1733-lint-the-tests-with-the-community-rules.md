# Contrôler les tests avec les règles de la communauté

> `642a722` · _Lint the tests with the community rules_
> lundi 28 décembre 2026, 17:33 · 14 fichiers, +220 −29 · sur `main`

## En bref

Un test peut être vert sans rien vérifier : un `await` oublié, un `expect(…)` sans suite. ESLint reçoit les règles
recommandées de Testing Library, jest-dom, Vitest et Playwright, et les défauts trouvés sont corrigés.

Le meilleur exemple était dans `NewsPages.test.tsx` :

```ts
expect(within(breadcrumb()).getByRole("link", { name: "News" })); // ne vérifie rien de plus
expect(
  within(breadcrumb()).getByRole("link", { name: "News" })
).toHaveAttribute("href", "/news"); // corrigé
```

## Fichier par fichier

### `eslint.config.js`

- Deux blocs : Vitest pour `src/`, Playwright pour `e2e/`.
- Côté Playwright, la moitié des règles ne donnent qu'un avertissement. Elles sont passées en **erreurs**, car un
  avertissement ne bloque ni le commit ni la CI.
- Une fonction d'aide nommée `expect…` compte comme une vérification. C'est une convention à respecter.

Trois règles sont coupées. Deux interdisent de lire la page sans passer par un rôle d'accessibilité, ce qui est
impossible pour une image décorative. La troisième prend `userEvent.setup()` pour un rendu.

### Les tests

Des vérifications plus précises (`not.toBeInTheDocument()` au lieu de `toBeNull()`). Les rares exceptions
portent un commentaire qui les explique.

---

[← précédent](2026-12-28-1721-remove-the-unused-mock-of-the-formatters.md) · [index](README.md) · [suivant →](2026-12-28-1737-measure-the-coverage-on-the-source-and-set-a-floor.md)
