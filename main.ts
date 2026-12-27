// A belated reply, rescued from the wrong pocket of the phone.
// The joke is small on purpose: one mishap, one reversal, no padding.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry — I typed the whole reply in my notes app under 'eggs, soap, call Mum', so the grocery list got my apology first.";

function checkExcuse(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`Excuse must fit 1-160 characters, got ${text.length}.`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Excuse escaped onto a second line; keep it to one breath.");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("No links in this apology; the groceries are innocent.");
  }
  if (/(^|\s)@[A-Za-z0-9_]+/.test(text)) {
    throw new Error("No handles either; blame the notes app, not a person.");
  }
  if (text.trim() !== text) {
    throw new Error("Trim the stray spaces before this late reply leaves.");
  }
  if (text.includes("  ")) {
    throw new Error("Double spaces make the apology look padded; tighten it.");
  }
}

checkExcuse(excuse);

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${excuse}\n`, "utf8");
console.log(`Wrote ${excuse.length} characters to /output/entry.txt`);
