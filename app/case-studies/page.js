import ResourceComingSoon from "../components/ResourceComingSoon";
import { buildPageMetadata } from "../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Case Studies Coming Soon | RYM Grenergy",
  description: "Case studies on RYM Grenergy's industrial AI deployments are coming soon.",
  path: "/case-studies",
});

export default function Page() {
  return (
    <ResourceComingSoon
      title="Case Studies"
      description="We’re preparing case studies on how industrial teams apply RYM Grenergy’s AI to day-to-day operations."
      visual="report"
      action={{ href: "/#solutions", label: "Explore solutions" }}
    />
  );
}
