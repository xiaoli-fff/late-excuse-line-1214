// late-excuse-line-1214
//
// One-line late excuse: the calendar app refuses the cancellation and
// turns the tables on its owner. Picked after checking the full live
// field (819 entries), which was heavy on alarms, toddlers, keys,
// shoes, elevators, houseplants, Roombas, geese and GPS reroutes; a
// calendar app promoting the meeting and demoting the speaker to
// optional appeared nowhere in it. The closing beat is a new event
// (the demotion), and the victim is the speaker.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  apology: string;
  request: string;
  reversal: string;
}

const BEATS: Beats = {
  apology: "Sorry I'm late —",
  request: "I asked my calendar app to cancel this meeting,",
  reversal: "and it promoted the meeting and demoted me to optional.",
};

function buildLine(beats: Beats): string {
  return `${beats.apology} ${beats.request} ${beats.reversal}`;
}

const LINE = buildLine(BEATS);

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry length ${line.length} outside 1-160 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
