import type {
  FullResult,
  Reporter,
  TestCase,
  TestResult,
} from "@playwright/test/reporter";

interface Visit {
  readonly name: string;
  readonly result: TestResult;
}

// Le bilan de la visite. Un même défaut touche souvent plusieurs pages (une
// couleur du thème, un composant partagé) : il est donné une fois, avec elles.
export default class TourReporter implements Reporter {
  private readonly visits: Visit[] = [];

  onTestEnd(test: TestCase, result: TestResult) {
    const isPassed = result.status === "passed";
    const isSkipped = result.status === "skipped";
    if (test.parent.project()?.name === "setup") {
      if (!isPassed && !isSkipped) {
        console.log(`✘ ${test.title} : ${result.error?.message ?? ""}`);
      }
      return;
    }
    const title = test.title.replace(/ should hold up$/, "");
    this.visits.push({ name: `${title} (${test.parent.title})`, result });
    process.stdout.write(isPassed ? "." : isSkipped ? "-" : "✘");
  }

  onEnd({ duration }: FullResult) {
    const withStatus = (...statuses: TestResult["status"][]) =>
      this.visits.filter(({ result }) => statuses.includes(result.status));
    const passed = withStatus("passed");
    const skipped = withStatus("skipped");
    const failed = withStatus("failed", "timedOut", "interrupted");

    const defects = new Map<string, string[]>();
    for (const { name, result } of failed) {
      const found = result.annotations.map(
        ({ type, description }) => `${type} : ${causeOf(type, description)}`
      );
      const interrupted = `interrompue : ${firstLine(result)}`;
      for (const defect of new Set(found.length > 0 ? found : [interrupted])) {
        defects.set(defect, [...(defects.get(defect) ?? []), name]);
      }
    }

    console.log("\n");
    const byReach = [...defects].sort(([, a], [, b]) => b.length - a.length);
    for (const [defect, names] of byReach) {
      console.log(`✘ ${defect}\n    ${names.join(", ")}`);
    }
    for (const { name, result } of skipped) {
      console.log(`- ${name} : ${result.annotations[0]?.description ?? ""}`);
    }
    console.log(
      `\n${passed.length} contrôles sans défaut, ${failed.length} avec ` +
        `(${defects.size} défauts différents), ${skipped.length} passés, ` +
        `en ${Math.round(duration / 1000)} s.` +
        (failed.length > 0 ? "\nDétail et captures : npm run e2e:report" : "")
    );
  }
}

// En accessibilité, l'élément donné en exemple change d'une page à l'autre, pas
// la cause. Ailleurs, il est le défaut lui-même.
const causeOf = (type: string, description = "") =>
  type === "accessibilité"
    ? description.replace(/ : « .* »/, " :").replace(/ :$/, "")
    : description;

const firstLine = ({ error, status }: TestResult) =>
  (error?.message ?? status).split("\n")[0];
