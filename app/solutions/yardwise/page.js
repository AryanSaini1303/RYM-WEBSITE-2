import YardWisePage from "./YardWisePage";
import { buildPageMetadata } from "../../lib/metadata";

export const metadata = buildPageMetadata({
  title: "YardWise — Spatial Yard & Warehouse Management | RYM Grenergy",
  description:
    "A spatial operations platform for yards, ICDs, container depots and warehouses.",
  path: "/solutions/yardwise",
});

export default function Page() {
  return <YardWisePage />;
}
