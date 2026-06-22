import type { Metadata } from "next";
import "./globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";

export const metadata: Metadata = {
  title: "Der Video-Partner fürs Recruiting | Studio Jakob",
  description:
    "Wir sind der Fulfillment-Partner für Video-Content und Testimonials. Studio Jakob übernimmt das gesamte Fulfillment für deine Recruiting-Videos.",
  openGraph: {
    title: "Der Video-Partner fürs Recruiting | Studio Jakob",
    description:
      "Wir sind der Fulfillment-Partner für Video-Content und Testimonials.",
    images: ["/images/opengraph-image-11-min.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Der Video-Partner fürs Recruiting | Studio Jakob",
    description:
      "Wir sind der Fulfillment-Partner für Video-Content und Testimonials.",
    images: ["/images/opengraph-image-11-min.jpg"],
  },
  icons: {
    icon: "/images/favicon.jpg",
    apple: "/images/webclip.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="antialiased">
        {children}
        <AgentationProvider />
      </body>
    </html>
  );
}
