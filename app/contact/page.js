import ContactPage from "./ContactPage";
import { buildPageMetadata } from "../lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact & Consultation | RYM Grenergy",
  description:
    "Connect with RYM Grenergy to discuss industrial workflows, book a DivyaDrishti AI 360 demo, speak with a solutions architect, or explore partnerships and careers.",
  path: "/contact",
});

export default function Page() {
  return <ContactPage />;
}
