import IndustriesPage from "./IndustriesPage";
import { buildPageMetadata } from "../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Industries We Serve | RYM Grenergy",
  description:
    "Industrial intelligence tailored for mining & minerals, railways, ports & MMLPs, heavy manufacturing, warehousing, utilities, and public infrastructure.",
  path: "/industries",
});

export default function Page() {
  return <IndustriesPage />;
}
