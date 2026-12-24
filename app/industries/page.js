import IndustriesPage from "./IndustriesPage";
import { buildPageMetadata } from "../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Manufacturing Subsectors | RYM Grenergy",
  description:
    "Explore industrial AI and automation for manufacturing, from mining and rail logistics to plant operations, warehousing and utilities.",
  path: "/industries",
});

export default function Page() {
  return <IndustriesPage />;
}
