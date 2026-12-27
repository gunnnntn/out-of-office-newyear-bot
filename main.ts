// Out-of-office reply for New Year's Day.
// Candidates considered (first three discarded as stock):
//  1. "Thanks for your email, I'm out of office for New Year's Day and will reply next year." (stock next-year gag)
//  2. "I'm currently celebrating New Year and will get back to you when I recover." (stock party/recovery)
//  3. "Out of office for New Year's — my resolution was to check email less, so I'm already winning." (stock resolution)
//  4. "I am out of office for New Year's Day; my inbox has also made a resolution to ignore everyone until Jan 2." (resolution again, inbox personification flat)
//  5. "Thank you for emailing a version of me that no longer exists — 2026 me is out, 2027 me hasn't signed the contract yet." (strong, but missing return date)
//  6. "I'm out of office for New Year's Day, so this auto-reply is the hardest either of us will work until Jan 2." (meta, insults sender)
//  7. "Your email has reached 2026 me, who is out of office; please expect a reply from 2027 me, who has not yet agreed to any of this." (near-final, no explicit New Year's Day)
//  8. "I am away for New Year's Day and my inbox is pretending this email is a problem for a future, more hydrated version of me." (hydrated = hangover stock)
//  9. "Out of office until Jan 2 — I have left my laptop, my calendar, and apparently my entire personality in last year." (list gag, no auto-reply wink)
// 10. "Thanks for your message; I'm out for New Year's Day, and my out-of-office reply is now the only employee who showed up." (cute, weak twist)
// 11. "Your email arrived in 2026 but I am out until Jan 2, so it will be answered by a stranger who shares my password and none of my optimism." (password detail off-brief)
// 12. "I am out of office for New Year's Day; the new me returns Jan 2 and has already asked to speak to HR about the old me's inbox." (funny, HR angle less universal)
// 13. "Thank you for your email — I'm away for New Year's Day, and this message will be read by the 2027 version of me, who is already disappointed in both of us." (disappointed = softer than agreed-to-none)
// Chosen: merges 5/7 with explicit holiday + Jan 2 return; genuine auto-reply
// frame, year-identity twist in final clause, no champagne/party/resolution stock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Thanks for your email — you've reached 2026 me, who is out of office for New Year's Day, so 2027 me will reply on Jan 2 despite having agreed to none of this.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
