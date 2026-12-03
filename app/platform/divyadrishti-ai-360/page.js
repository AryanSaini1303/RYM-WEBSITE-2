import PlatformPage from "../PlatformPage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Platform — DivyaDrishti AI 360 | RYM Grenergy",
  description:
    "A unified AI layer for connected business operations. DivyaDrishti AI 360 connects physical operations, data, intelligence and workflows within one platform.",
  path: "/platform/divyadrishti-ai-360",
});

export default function Page() {
  return <PlatformPage />;
}
