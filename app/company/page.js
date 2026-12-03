import CompanyPage from "./CompanyPage";
import { buildPageMetadata } from "../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Company | RYM Grenergy",
  description:
    "Meet RYM Grenergy, its leadership, technology expertise, achievements and journey building industrial intelligence systems.",
  path: "/company",
});

export default function Page() {
  return <CompanyPage />;
}
