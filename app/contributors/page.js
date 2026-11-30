import { ContributorsView } from "../views";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "OQM Contributors",
  description: "Results sent by external contributors outside arXiv, each read in full and checked before entering the catalogue, with the contributors' AI-use statements.",
  path: "/contributors",
});

export default function Page() {
  return <ContributorsView />;
}
