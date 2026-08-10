import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { AuthProvider } from "@/components/auth/auth-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://loothubs.com"),
  title: {
    default: "LootHubs — Systèmes et interfaces pour vos projets",
    template: "%s — LootHubs",
  },
  description:
    "LootHubs réunit des systèmes, interfaces et outils prêts à l'emploi, pensés pour la fiabilité et la clarté du code.",
  keywords: ["LootHubs", "systèmes", "interfaces", "outils de développement", "boutique digitale"],
  openGraph: {
    title: "LootHubs — Systèmes et interfaces pour vos projets",
    description:
      "Des systèmes et interfaces pensés pour durer, réunis en un seul endroit.",
    url: "https://loothubs.com",
    siteName: "LootHubs",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LootHubs",
    description: "Des systèmes et interfaces pensés pour durer, réunis en un seul endroit.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
