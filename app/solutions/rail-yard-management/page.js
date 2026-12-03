import RailYardManagementPage from "./RailYardManagementPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Rail Yard Management & AI Automation | RYM Grenergy",
  description:
    "Connected rail-yard operations combining train/rake visibility, wagon intelligence, yard planning, asset monitoring and operational dashboards.",
  path: "/solutions/rail-yard-management",
});

export default function Page() {
  return <RailYardManagementPage />;
}
