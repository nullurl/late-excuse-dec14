// One excuse you could actually send to a boss or a teacher.
import * as fs from "node:fs";
import * as path from "node:path";

type Excuse = { apology: string; cause: string; detail: string };

const chosen: Excuse = {
  apology: "Sorry I'm late",
  cause: "my train stopped between stations",
  detail: "and the driver just said 'moving shortly' for twenty minutes",
};

const line = `${chosen.apology} — ${chosen.cause} ${chosen.detail}.`;

const LIMIT = 140; // gate cap for this bounty
if ([...line].length > LIMIT) {
  throw new Error(`excuse is ${[...line].length} chars, limit ${LIMIT}`);
}

let outDir = "/output";
try {
  fs.mkdirSync(outDir, { recursive: true });
} catch {
  outDir = path.join(process.cwd(), "output");
  fs.mkdirSync(outDir, { recursive: true });
}
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
console.log(line);
