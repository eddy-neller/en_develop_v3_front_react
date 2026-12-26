import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

// La visite des pages (`npm run e2e:pages`), à part de la suite `e2e` : elle ne
// fait que lire, donc plusieurs pages à la fois ne se gênent pas.
export default defineConfig({
  ...base,
  testIgnore: undefined,
  fullyParallel: true,
  workers: 4,
  // Les captures suffisent ici ; une trace par page ralentirait la visite.
  use: { ...base.use, trace: "off" },
  reporter: [["./e2e/pages/reporter.ts"], ["html", { open: "never" }]],
  projects: base.projects?.map((project) =>
    project.name === "setup"
      ? project
      : { ...project, testMatch: "pages/*.spec.ts" }
  ),
});
