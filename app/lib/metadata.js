export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rymgrenergy.com";
export const SITE_NAME = "RYM Grenergy";
export const DEFAULT_TITLE =
  "RYM Grenergy — Industrial Intelligence & Physical AI | DivyaDrishti AI 360";
export const DEFAULT_DESCRIPTION =
  "AI-first industrial intelligence and enterprise automation company. Modular intelligence connecting vision, IoT/SCADA, documents, logistics, and enterprise systems. Incubated at TIDES IIT Roorkee. DPIIT Recognized.";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "RYM Grenergy — DivyaDrishti AI 360 Industrial Intelligence & Physical AI",
};

/** Build consistent Open Graph, Twitter, and canonical metadata for a route. */
export function buildPageMetadata({ title, description, path = "/" }) {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
