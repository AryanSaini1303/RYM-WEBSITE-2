import IntellexaAIPage from "./IntellexaAIPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Intellexa AI — Intelligent Document Intelligence | RYM Grenergy",
  description:
    "Transform large document collections into searchable, contextual and actionable knowledge.",
  path: "/solutions/intellexa-ai",
});

export default function Page() {
  return <IntellexaAIPage />;
}
