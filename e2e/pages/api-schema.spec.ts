import { spawnSync } from "node:child_process";
import { expect, test } from "../support/fixtures";

// Le back en marche rend-il encore ce que les fixtures imitent ? Sans ce
// contrôle, un champ renommé là-bas laisserait la suite Vitest au vert.
test("API schema should match the saved copy", () => {
  const { stderr } = spawnSync("node", ["scripts/api-schema.mjs", "--check"], {
    encoding: "utf8",
  });
  const problem = stderr.trim();
  // Lu par le bilan de la visite (reporter.ts).
  test.info().annotations.push({ type: "API", description: problem });
  expect(problem).toBe("");
});
