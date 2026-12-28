import { defineConfig } from "vitest/config";
import babel from "@rolldown/plugin-babel";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import * as path from "node:path";

// Le compilateur ajoute ses propres branches (« cette valeur a-t-elle
// changé ? »), que la couverture prendrait pour du code non testé : 78 % des
// branches au lieu de 92 %. Elle se mesure donc sur le code écrit.
const withCoverage = process.argv.some((arg) => arg.startsWith("--coverage"));

export default defineConfig({
  // Les tests passent par le React Compiler comme l'application : un
  // composant que la compilation casserait échoue ici, pas en production.
  plugins: withCoverage ? [] : [babel({ presets: [reactCompilerPreset()] })],
  test: {
    include: ["src/**/*.test.{ts,tsx}", "src/**/__tests__/**/*.{ts,tsx}"],
    environment: "jsdom",
    globals: true,
    setupFiles: "src/setupTests.ts",
    // Valeur fixe pour les tests, indépendante du `.env` du développeur et
    // absente en CI : sans elle, httpClient signale une VITE_API_URL vide.
    env: { VITE_API_URL: "/api" },
    reporters: ["dot"],
    testTimeout: 10000,
    // Rend leur vraie fonction aux `vi.spyOn` avant chaque test : un espion
    // oublié compterait les appels du test suivant, et le résultat dépendrait
    // de l'ordre des tests.
    restoreMocks: true,
    // En local, Vitest prendrait presque tous les cœurs : deux suites lancées
    // en même temps satureraient la machine. Les runners CI, plus petits,
    // gardent la valeur par défaut.
    maxWorkers: process.env.CI ? undefined : 5,
    // jsdom est préparé une fois par processus et non par fichier ; chaque
    // fichier garde sa propre `window` et ses modules. Ce mode retient la
    // mémoire d'un fichier à l'autre : au-delà de la limite, le processus est
    // remplacé.
    pool: "vmForks",
    vmMemoryLimit: "400MB",
    coverage: {
      reporter: ["html", "text-summary"],
      include: ["src/**/*.{ts,tsx}"],
      // Seulement ce qui n'est pas notre code à tester.
      exclude: [
        "src/**/__tests__/**",
        "src/**/*.test.{ts,tsx}",
        "src/setupTests.ts",
        "src/lib/utils/tests/**",
        "src/**/types/**",
        "src/main.tsx",
        "src/components/ui/**",
      ],
      // Un peu sous le niveau atteint : un filet contre une baisse, pas un
      // chiffre à poursuivre.
      thresholds: { statements: 95, branches: 90, functions: 95, lines: 96 },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
});
