import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import eslintReact from "@eslint-react/eslint-plugin";
import pluginReactHooks from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import testingLibrary from "eslint-plugin-testing-library";
import jestDom from "eslint-plugin-jest-dom";
import vitest from "@vitest/eslint-plugin";
import playwright from "eslint-plugin-playwright";

const VITEST_FILES = [
  "src/**/__tests__/**/*.{ts,tsx}",
  "src/**/*.test.{ts,tsx}",
  "src/lib/utils/tests/**/*.{ts,tsx}",
];

export default defineConfig([
  {
    ignores: [
      "coverage",
      "dist",
      "node_modules",
      "build",
      // Sorties de Playwright (ignorées par git)
      "playwright-report",
      "test-results",
      "blob-report",
      "vite.config.ts",
      "vitest.config.ts",
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    plugins: { js, "react-hooks": pluginReactHooks },
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      // Règles recommandées du plugin, qui suivent ses montées de version.
      // `exhaustive-deps` passe en erreur : un warning ne bloquerait ni le
      // hook pre-commit ni la CI.
      ...pluginReactHooks.configs.recommended.rules,
      "react-hooks/exhaustive-deps": "error",
    },
  },
  {
    // Règles typées : détectent aussi les `any` implicites (ex. `instanceof`
    // sur une classe générique) et les casts inutiles
    files: ["src/**/*.{ts,tsx}", "e2e/**/*.ts", "playwright*.config.ts"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unsafe-argument": "error",
      "@typescript-eslint/no-unsafe-assignment": "error",
      "@typescript-eslint/no-unsafe-call": "error",
      "@typescript-eslint/no-unsafe-member-access": "error",
      "@typescript-eslint/no-unsafe-return": "error",
      "@typescript-eslint/no-unnecessary-type-assertion": "error",
      // Props en lecture seule : un composant ne modifie jamais ce qu'il
      // reçoit, le parent produit une nouvelle valeur. `config` : les
      // intercepteurs Axios modifient la requête par conception.
      "no-param-reassign": [
        "error",
        { props: true, ignorePropertyModificationsFor: ["config"] },
      ],
    },
  },
  {
    // Règles React d'ESLint React, typées (`no-leaked-conditional-rendering`
    // lit le type de la condition). Les règles des hooks restent celles du
    // plugin officiel `react-hooks` : leurs copies sont coupées ici pour ne
    // pas signaler deux fois la même erreur.
    files: ["src/**/*.{ts,tsx}"],
    extends: [eslintReact.configs["recommended-type-checked"]],
    rules: {
      "@eslint-react/error-boundaries": "off",
      "@eslint-react/exhaustive-deps": "off",
      "@eslint-react/purity": "off",
      "@eslint-react/rules-of-hooks": "off",
      "@eslint-react/set-state-in-effect": "off",
      "@eslint-react/set-state-in-render": "off",
      "@eslint-react/static-components": "off",
      "@eslint-react/unsupported-syntax": "off",
      "@eslint-react/use-memo": "off",
    },
  },
  {
    // Fast Refresh : un fichier de composants n'exporte que des composants,
    // sinon Vite recharge toute la page et l'état est perdu. Préréglage
    // `vite` : les constantes exportées passent, comme le permet le plugin
    // React de Vite. Les tests ne sont pas servis par le serveur de dev.
    ...reactRefresh.configs.vite(),
    files: ["src/**/*.{ts,tsx}"],
    ignores: [
      "src/**/__tests__/**",
      "src/**/*.test.{ts,tsx}",
      "src/lib/utils/tests/**",
      // Un fichier qui appelle createContext exporte son provider et ses
      // hooks : le recharger en entier est voulu, une mise à jour à chaud
      // créerait un nouveau contexte que les composants affichés ignorent.
      "src/contexts/**",
      "src/features/*/contexts/**",
      // shadcn exporte ses variantes (buttonVariants…) avec ses composants.
      "src/components/ui/**",
    ],
  },
  {
    // Composants générés par la CLI shadcn : on ne les retouche pas pour des
    // idiomes React 19 ou des cas qu'ils gèrent eux-mêmes (clés d'index sur
    // des listes figées, style injecté par le graphique).
    files: ["src/components/ui/**/*.tsx"],
    rules: {
      "@eslint-react/dom-no-dangerously-set-innerhtml": "off",
      "@eslint-react/no-array-index-key": "off",
      "@eslint-react/no-context-provider": "off",
      "@eslint-react/no-leaked-conditional-rendering": "off",
      "@eslint-react/no-use-context": "off",
    },
  },
  {
    // Les matchers asymétriques de Vitest (`expect.any()`,
    // `expect.objectContaining()`…) sont typés `any` par la bibliothèque.
    // Les autres règles `no-unsafe-*` restent actives : un `any` stocké dans
    // une variable puis utilisé est toujours signalé.
    files: VITEST_FILES,
    rules: {
      "@typescript-eslint/no-unsafe-assignment": "off",
    },
  },
  {
    // Règles recommandées des tests : une requête ou une attente sans `await`,
    // un `expect` sans vérification, un test sans assertion…
    files: VITEST_FILES,
    extends: [
      testingLibrary.configs["flat/react"],
      jestDom.configs["flat/recommended"],
      vitest.configs.recommended,
    ],
    rules: {
      // Images décoratives, paragraphes et cadres n'ont pas de rôle à viser :
      // le DOM reste le seul chemin. L'ordre de préférence des sélecteurs est
      // dans AGENTS.md.
      "testing-library/no-container": "off",
      "testing-library/no-node-access": "off",
      // Prend `userEvent.setup()` et nos `setup()` de hooks pour des rendus.
      "testing-library/render-result-naming-convention": "off",
      "testing-library/no-debugging-utils": "error",
      "vitest/no-disabled-tests": "error",
      // Une fonction `expect…` (expectSpinnerWhileLoading, expectGone…) contient
      // les assertions du test qui l'appelle.
      "vitest/expect-expect": [
        "error",
        { assertFunctionNames: ["expect", "expect*"] },
      ],
    },
  },
  {
    files: ["e2e/**/*.ts"],
    extends: [playwright.configs["flat/recommended"]],
    rules: {
      // Le préréglage en laisse la moitié en avertissement, qui ne bloquerait
      // ni le hook pre-commit ni la CI.
      ...Object.fromEntries(
        Object.entries(playwright.configs["flat/recommended"].rules)
          .filter(([, level]) => level === "warn")
          .map(([name]) => [name, "error"])
      ),
      "playwright/expect-expect": [
        "error",
        { assertFunctionPatterns: ["^expect"] },
      ],
      // `test.skip(condition, raison)` : pas de donnée à visiter, session
      // encore valide. Un test coupé sans condition reste refusé.
      "playwright/no-skipped-test": ["error", { allowConditional: true }],
    },
  },
  {
    // La visite relève tous les défauts d'une page avant d'échouer, et ne
    // vérifie que ce que la page possède : ses conditions sont voulues.
    files: ["e2e/pages/tour.spec.ts"],
    rules: {
      "playwright/no-conditional-expect": "off",
      "playwright/no-conditional-in-test": "off",
    },
  },
]);
