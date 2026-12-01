import { notFound, permanentRedirect } from "next/navigation";
import { PRIORITY_RECORDS, PROMOTED_PROPOSALS } from "../../data/proposals";
import { ProposalView } from "../../views";
import { pageMetadata } from "../../seo";

export const dynamicParams = false;

const find = (key) => PRIORITY_RECORDS.find((it) => it.key === key || it.formerly === key);
// Proposals moved to the catalogue (for example PC3, now C20) keep their old URLs as redirects.
const promoted = (key) => PROMOTED_PROPOSALS.find((it) => it.key === key || it.formerly === key);

// Former identifiers (P1–P81) keep their pages; their canonical URL is the current key.
export function generateStaticParams() {
  return [...PRIORITY_RECORDS, ...PROMOTED_PROPOSALS].flatMap((it) => [it.key, it.formerly].filter(Boolean)).map((key) => ({ key }));
}

export function generateMetadata({ params }) {
  const moved = promoted(params.key);
  if (moved) {
    return pageMetadata({
      title: `${moved.key} · ${moved.title} (moved to the catalogue as ${moved.entry})`,
      description: `${moved.title}. This proposal moved to the catalogue as entry ${moved.entry} on ${moved.date}.`,
      path: `/p/${moved.entry}`,
    });
  }
  const it = find(params.key);
  if (!it) return {};
  return pageMetadata({
    title: `${it.key} · ${it.title} (${it.withdrawal ? "withdrawn proposal" : "proposed problem"})`,
    description: it.withdrawal
      ? `${it.title}. Withdrawn in the 19 November 2026 selection review. Read the reason, sources and original question.`
      : `Candidate open problem suggested by AI, not a catalogue entry (${it.catName}). ${it.statement}`,
    path: `/np/${it.key}`,
  });
}

export default function Page({ params }) {
  const moved = promoted(params.key);
  if (moved) permanentRedirect(`/p/${moved.entry}`);
  if (!find(params.key)) notFound();
  return <ProposalView pkey={params.key} />;
}
