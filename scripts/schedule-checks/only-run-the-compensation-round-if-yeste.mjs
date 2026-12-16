import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const daysPath = path.join(root, "data", "days.json");

try {
  const sh = new Date(Date.now() + 8 * 3600 * 1000);
  const yesterday = new Date(sh.getTime() - 24 * 3600 * 1000).toISOString().slice(0, 10);
  const days = JSON.parse(fs.readFileSync(daysPath, "utf8"));
  const have = new Set(days.map((d) => d.date));
  if (have.has(yesterday)) {
    console.log("yesterday " + yesterday + " already recorded; skip");
    console.log("CINDY_PRECHECK_OK");
    process.exit(2);
  }
  console.log("yesterday " + yesterday + " missing; run compensation");
  console.log("CINDY_PRECHECK_OK");
  process.exit(0);
} catch (err) {
  console.error("precheck failed: " + (err && err.message ? err.message : String(err)));
  process.exit(1);
}
