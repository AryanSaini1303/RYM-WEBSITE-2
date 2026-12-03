import LifeAtRymPage from "./LifeAtRymPage";
import { buildPageMetadata } from "../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Life at RYM | RYM Grenergy",
  description:
    "Explore RYM Grenergy's engineering culture, Gurugram headquarters, employee directory, and career opportunities.",
  path: "/life-at-rym",
});

export default function Page() {
  return <LifeAtRymPage />;
}
