// Bitcoin Next Friday: One Number, One Reason -- make.fun entry.
// One short line, at most 160 characters: a single exact USD
// number for Friday Dec 18, 2026, plus the sharpest reason.
//
// Market read at writing time (Sun Dec 13, 2026, ~07:30 WIB):
// BTC ~$47,715, bouncing on thin weekend liquidity after the
// Dec 10 FOMC shock (intraday flush toward ~$45.6k on Dec 11),
// with the bounce already rejected under the $48k area. The
// submission titles visible on the bounty lean heavily one way:
// crowded-short squeeze calls clustered at $48k-$50k. That lane
// is both crowded and, on the facts, the weaker trade:
//
// - The Dec 10 FOMC was a hawkish hike, not a dovish pause:
//   +25bp to 4.00-4.25% under chair Kevin Warsh, no pause signal,
//   and the dot median for end-2027 moved UP to 4.6% -- two more
//   hikes priced into 2027. Core CPI at 2.9% y/y gives the Fed no
//   reason to soften that path before year-end.
// - A rising real-yield path is a direct headwind for a
//   zero-yield asset; it is a flow/liquidity argument, not a mood.
// - The bounce since Friday is a weekend move: thin books, no US
//   desk flow. The first real test is Monday's US open, where
//   desks reprice the hawkish dots with size. That is the dated
//   mechanism the line names.
//
// Number: $44,850 is ~6% under spot -- a break of the Dec 11 low
// rather than a round-number guess, sized to a week in which BTC
// already printed a ~7% intraday flush on Dec 10. One exact
// figure, checkable against Friday's print; no range, no hedge,
// no second price level to blur which number is the call.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "BTC $44,850 on Friday Dec 18: Warsh's Dec 10 hike and " +
  "4.6% end-2027 dots keep real yields rising, so the thin " +
  "weekend bounce gets sold into Monday's US open.";

// Gate from the rules: UTF-8 text, 1 to 160 characters, not only
// white space, one line.
const length = [...call].length;
if (length < 1 || length > 160) {
  throw new Error(`call is ${length} chars, gate allows 1-160`);
}
if (call.trim() === "" || /[\r\n]/.test(call)) {
  throw new Error("call must be a single non-blank line");
}
// Exactly one exact dollar figure: the call itself. A second
// price would break the "one number" brief even inside the gate.
const dollarFigures = call.match(/\$\d[\d,]*/g) ?? [];
if (dollarFigures.length !== 1 || dollarFigures[0] !== "$44,850") {
  throw new Error(`expected one exact figure, found: ${dollarFigures}`);
}
for (const beat of ["Friday Dec 18", "4.6% end-2027 dots", "real yields rising"]) {
  if (!call.includes(beat)) {
    throw new Error(`call lost its beat: ${beat}`);
  }
}

// No range, no direction-only hedge: the brief pays for one
// checkable number, so words that would soften the call into a
// zone ("around", "near", "between", "could") fail the build.
for (const hedge of ["around", "near ", "between", "could", "maybe"]) {
  if (call.toLowerCase().includes(hedge)) {
    throw new Error(`call hedges with "${hedge.trim()}"; keep it exact`);
  }
}
// The reason must stay dated and concrete: a named FOMC date and
// a dot figure, not a vibe. Both are already in the beat list
// above; this pins the pairing so one cannot survive without
// the other in a later edit.
if (!call.includes("Dec 10 hike") || !call.includes("Monday's US open")) {
  throw new Error("call lost its dated catalyst or its liquidity test");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call + "\n", "utf8");
console.log(call);
console.log(`${length} characters, ${160 - length} under the 160 gate`);
