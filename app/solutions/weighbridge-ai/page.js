import WeighbridgeAIPage from "./WeighbridgeAIPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Weighbridge AI | RYM Grenergy",
  description:
    "AI-assisted weighbridge validation and vehicle movement intelligence that strengthens transaction integrity and operational visibility.",
  path: "/solutions/weighbridge-ai",
});

export default function Page() {
  return <WeighbridgeAIPage />;
}
