import ResourceComingSoon from "../components/ResourceComingSoon";

export const metadata = {
  title: "Case Studies Coming Soon | RYM Grenergy",
  description: "Case studies on RYM Grenergy's industrial AI deployments are coming soon.",
};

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
