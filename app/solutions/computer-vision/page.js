import ComputerVisionPage from "./ComputerVisionPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Computer Vision & Video Analytics | RYM Grenergy",
  description:
    "AI-powered visual intelligence for safety, security, compliance, asset visibility, and operational monitoring with DivyaDrishti AI 360.",
  path: "/solutions/computer-vision",
});

export default function Page() {
  return <ComputerVisionPage />;
}
