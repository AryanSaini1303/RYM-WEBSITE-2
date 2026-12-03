import PlatformIntegrationPage from "./PlatformIntegrationPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Platform & Integration Services | RYM Grenergy",
  description:
    "Enterprise engineering and edge deployment connecting CCTV, PLCs, SCADA, weighbridges, SAP/Oracle ERP and FOIS with DivyaDrishti AI 360, including on-premises and air-gapped deployment.",
  path: "/solutions/platform-integration-services",
});

export default function Page() {
  return <PlatformIntegrationPage />;
}
