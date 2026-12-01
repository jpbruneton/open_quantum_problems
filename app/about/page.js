import { AboutView } from "../views";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "About and method",
  description: "Who maintains the catalogue, how it is built and reviewed with AI systems, what its statuses mean, and how to use and cite it.",
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}
