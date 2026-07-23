import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Syne } from "next/font/google";
import "./globals.css";

const body = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rijasohail.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rija Sohail | Generative AI Engineer",
    template: "%s | Rija Sohail",
  },
  description:
    "Portfolio of Rija Sohail, Generative AI Engineer specializing in LLM applications, RAG, LangChain, LangGraph, Voice AI, and multimodal systems. Based in Lahore, Pakistan. Open to remote AI engineering roles.",
  keywords: [
    "Generative AI Engineer",
    "LLM Applications",
    "RAG",
    "LangChain",
    "LangGraph",
    "Voice AI",
    "Multimodal AI",
    "Rija Sohail",
  ],
  authors: [{ name: "Rija Sohail" }],
  creator: "Rija Sohail",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Rija Sohail | Generative AI Engineer",
    description:
      "Immersive portfolio for production AI systems: agents, RAG platforms, voice AI, and reliable backends.",
    siteName: "Rija Sohail Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rija Sohail | Generative AI Engineer",
    description:
      "LLM applications, RAG, LangGraph agents, Voice AI, and multimodal systems.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
