import ResourceComingSoon from "../components/ResourceComingSoon";

export const metadata = {
  title: "Insights Coming Soon | RYM Grenergy",
  description: "Research, technical perspectives, and company news from RYM Grenergy are coming soon.",
};

export default function Page() {
  return (
    <ResourceComingSoon
      title="Insights"
      description="We’re preparing technical articles, research updates, and news from RYM Grenergy."
      visual="research"
      action={{ href: "/platform/divyadrishti-ai-360", label: "Explore the platform" }}
    />
  );
}
