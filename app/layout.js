import "./globals.css";
import InitialLoader from "./components/InitialLoader";

export const metadata = {
  title: "RYM Grenergy — Industrial Intelligence & Physical AI | DivyaDrishti AI 360",
  description:
    "AI-first industrial intelligence and enterprise automation company. Modular intelligence connecting vision, IoT/SCADA, documents, logistics, and enterprise systems. Incubated at TIDES IIT Roorkee. DPIIT Recognized.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0A192F]">
        <InitialLoader />
        {children}
      </body>
    </html>
  );
}
