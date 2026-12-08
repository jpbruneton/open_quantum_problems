import { FilteredProblemsView } from "../views";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Lean verified problems",
  description: "Claimed solutions whose main theorem is formalized in Lean, by their authors or by a major AI laboratory.",
  path: "/lean-verified",
});

export default function Page() {
  return <FilteredProblemsView leanOnly />;
}
