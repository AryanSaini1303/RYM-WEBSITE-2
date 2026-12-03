import IntelligentAnalystPage from "./IntelligentAnalystPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Intelligent SLA — AI Business Analyst | RYM Grenergy",
  description:
    "An AI business analyst that turns operational and business data into summaries, trends, explanations and actionable recommendations.",
  path: "/solutions/intelligent-analyst",
});

export default function Page() {
  return <IntelligentAnalystPage />;
}
