import MmlpSpatialOperationsPage from "./MmlpSpatialOperationsPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "MMLP & Spatial Operations | RYM Grenergy",
  description:
    "Explore connected logistics operations through an interactive 3D Multi-Modal Logistics Park (MMLP) model, showcasing physical infrastructure, asset movement, operational status and connected intelligence modules.",
  path: "/solutions/mmlp-spatial-operations",
});

export default function Page() {
  return <MmlpSpatialOperationsPage />;
}
