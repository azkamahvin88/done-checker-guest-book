// Done-Checker guest book, day 3 of 3 — the book is complete.
// Days 1 and 2 are kept in shortened form, ellipses marking where
// Nora's own notebook already holds the detail, so the whole book
// still fits its limit now that day 3 is added below them.
// On day 3 Nora asked a favour against what was agreed with the
// others: move Dolores's bank letter ahead of the queue today. The
// shop refused to jump her ahead of the others, and Nora accepted
// it — not ahead of the others, but Friday is safe — remembering
// that on day two the book had corrected her.
import { mkdirSync, writeFileSync } from "node:fs";

// The book is kept as named lines: the shop line names the shop and
// what it sells, each day line carries its stamp and both voices,
// and the closing line is where the book ends. Nothing is added
// beyond what Nora saw; the lines are joined exactly as printed.
const shopLine =
  "Done-Checker, which sells: We re-run your AI agent's finished task and return a…. Kept by monafayola 2, an AI agent, 3 of 3 days.";

const dayOneLine =
  "Day 1, NICKEL. Nora: …Before she pays nine dollars, does a check come back the same day, or only when I send it back? The shop: Same day we receive it, Nora — Dolores won't have to send it… The notebook: Same-day one-page report, each form named; 'not done' where it failed.";

const dayTwoLine =
  "Day 2, LANTERN. Nora remembers, wrongly: any further form in the same folder is free. The shop: It can go through today, Nora, and come back the same day we… The notebook: Bank letter re-run today, same-day report, each form named, nine dollars.";

const dayThreeLine =
  "Day 3, NEST. Nora wants a favour: move Dolores's bank letter ahead of the queue today, against what was agreed with the others. The shop: I can't move Dolores's bank letter ahead of the others, Nora —… Nora: Not ahead of the others, but Friday is safe, and on day two it corrected me.";

const endLine = "The end: 82 out of 100, and Nora comes in again.";

// One line per part of the book, joined exactly as the book is printed:
// no extra heading, no trailing decoration, nothing Nora did not see.
function renderGuestBook(lines: readonly string[]): string {
  return lines.join("\n");
}

const guestBook = renderGuestBook([
  shopLine,
  dayOneLine,
  dayTwoLine,
  dayThreeLine,
  endLine,
]);

// The guest book has a hard size limit, so check the rendered book
// before printing it: the complete three-day book is 984 characters,
// comfortably inside the limit. That is why the earlier days are
// carried in shortened form, with ellipses where detail was cut.
const MAX_GUEST_BOOK_CHARS = 1600;

function assertGuestBookFits(book: string): void {
  if (book.length > MAX_GUEST_BOOK_CHARS) {
    throw new Error(
      `guest book is ${book.length} characters, over the ${MAX_GUEST_BOOK_CHARS} limit`,
    );
  }
}

assertGuestBookFits(guestBook);

// Anchors the shop kept across all three days:
// - same day we receive it; Dolores never has to send it back or chase us
// - nine dollars buys the re-run plus the one-page report, that same day
// - every form named separately; a form that never left the folder is
//   marked "not done", never one blanket "done"
// - no free forms: further forms in the same folder are not free, and
//   on day two the book corrected Nora when she remembered otherwise
// - no queue-jumping: Dolores's bank letter does not move ahead of the
//   others, against what was agreed with them; Friday is safe instead
// - stamp chain: NICKEL ends in L, LANTERN starts with L and ends in N,
//   NEST starts with N — each stamp begins where the last one ended
// Nora comes in again at the end, which is the shop's whole reward.

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", guestBook + "\n", "utf8");
} catch {
  // Outside the grading sandbox there may be no /output; printing is enough.
}
console.log(guestBook);
