import { notFound, permanentRedirect } from "next/navigation";
import { ALL_PROBLEMS, MOVED_TO_PROPOSALS, getProblem, getCategory } from "../../data/problems";
import { ProblemView } from "../../views";
import { pageMetadata } from "../../seo";

export const dynamicParams = false;

// Entries moved to the New problems page (for example G11, now PG3) keep their old URLs as redirects.
const moved = (id) => MOVED_TO_PROPOSALS.find((it) => it.id === id);

export function generateStaticParams() {
  return [...ALL_PROBLEMS.map((p) => ({ id: p.id })), ...MOVED_TO_PROPOSALS.map((it) => ({ id: it.id }))];
}

export function generateMetadata({ params }) {
  const m = moved(params.id);
  if (m) {
    return pageMetadata({
      title: `${m.id} (moved to New problems as ${m.key})`,
      description: `Entry ${m.id} moved to the New problems page as ${m.key} on ${m.date}.`,
      path: `/np/${m.key}`,
    });
  }
  const p = getProblem(params.id);
  if (!p) return {};
  return pageMetadata({
    title: `${p.id} · ${p.title}`,
    description: `${getCategory(p.cat).name}. ${p.statement}`,
    path: `/p/${p.id}`,
  });
}

export default function Page({ params }) {
  const m = moved(params.id);
  if (m) permanentRedirect(`/np/${m.key}`);
  if (!getProblem(params.id)) notFound();
  return <ProblemView id={params.id} />;
}
