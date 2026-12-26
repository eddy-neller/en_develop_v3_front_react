import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Où Vite note ses serveurs en marche, un fichier chacun. Il en refuse un
// deuxième pour le même dossier : les tests passent donc par celui qui tourne.
const LOCK_DIR = "node_modules/.vite/lock";

interface ServerRecord {
  command: string;
  pid: number;
  urls?: { local?: string[] };
}

const isAlive = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

// Le port du serveur de développement déjà lancé dans ce dossier. Format
// interne à Vite : illisible, on fait comme si aucun ne tournait.
export const runningServerPort = (): string | undefined => {
  try {
    return readdirSync(LOCK_DIR)
      .filter((file) => file.endsWith(".json"))
      .map(
        (file) =>
          JSON.parse(readFileSync(join(LOCK_DIR, file), "utf8")) as ServerRecord
      )
      .filter(({ command, pid }) => command === "dev" && isAlive(pid))
      .map(({ urls }) => new URL(urls?.local?.[0] ?? "").port)
      .find(Boolean);
  } catch {
    return undefined;
  }
};
