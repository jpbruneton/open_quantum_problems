import { ALL_PROBLEMS, CATEGORIES, CORRECTION_LOGS, LITERATURE_UPDATE, LITERATURE_UPDATES } from "./data/problems";
import { PRIORITY_RECORDS, PROPOSALS_EVIDENCE_REVIEW, proposalBatch } from "./data/proposals";
import { NEW_RESEARCH_NOTES } from "./data/research-notes";
import { CONTRIBUTIONS_UPDATED } from "./data/contributions";
import { SITE_URL } from "./seo";

const latest = (dates) => dates.filter(Boolean).sort().at(-1);

// An entry page changes when it is reviewed, updated from the literature or corrected.
export function entryLastModified(p) {
  const logs = [...LITERATURE_UPDATES, ...CORRECTION_LOGS].filter((u) => u.ids.includes(p.id)).map((u) => u.date);
  return latest([p.reviewedAt, ...logs]);
}

// A proposal page changes when it is created, covered by the 27 November review or reviewed again.
export function proposalLastModified(it) {
  return latest([PROPOSALS_EVIDENCE_REVIEW.date, proposalBatch(it).date, it.reviewedAt]);
}

// One URL per page; former proposal identifiers are left out (their canonical is the current key).
// The draft /trends page is unlisted and marked noindex until it is published.
export default function sitemap() {
  const site = LITERATURE_UPDATE.date;
  const entries = [
    ...["/", "/new-problems", "/sharp", "/improved", "/claimed-solved", "/lean-verified", "/similar", "/about"].map((path) => [path, site]),
    ["/new-research", latest(NEW_RESEARCH_NOTES.map((n) => n.updated))],
    ["/contributors", CONTRIBUTIONS_UPDATED],
    ...CATEGORIES.map((c) => [`/c/${c.slug}`, latest(ALL_PROBLEMS.filter((p) => p.cat === c.slug).map(entryLastModified))]),
    ...ALL_PROBLEMS.map((p) => [`/p/${p.id}`, entryLastModified(p)]),
    ...PRIORITY_RECORDS.map((it) => [`/np/${it.key}`, proposalLastModified(it)]),
    ...NEW_RESEARCH_NOTES.map((n) => [n.pdf.split("?")[0], n.updated]),
  ];
  return entries.map(([path, lastModified]) => ({ url: `${SITE_URL}${path}`, lastModified: lastModified || site }));
}
