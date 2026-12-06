import type { Metadata, Viewport } from "next";
import { Doto, Figtree, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteShell } from "@/components/layout/SiteShell";
import { counts } from "@/lib/data/compounds";
import { site } from "@/lib/site";
import { SyncBridge } from "@/components/sync/SyncBridge";
import { ServiceWorker } from "@/components/layout/ServiceWorker";
import "./globals.css";

const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700"],
});

const readout = Doto({
  subsets: ["latin"],
  variable: "--font-doto",
  weight: ["400", "600", "700"],
});

const mono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://www.${site.domain}`),
  title: {
    default: "Aevum · Peptide protocols and evidence",
    template: "%s · Aevum",
  },
  description: `Log what you took, see what the human evidence actually says, and track every injection. ${counts.total} peptide compounds with protocols, published dosing, interaction warnings, and vial math.`,
  openGraph: {
    title: "Aevum · Peptide protocols and evidence",
    description: `${counts.total} peptide compounds with protocols and published dosing, ranked by the strength of the evidence behind it.`,
    siteName: "Aevum",
    type: "website",
  },
  appleWebApp: { capable: true, title: "Aevum", statusBarStyle: "default" },
  icons: {
    icon: "/favicon.svg",
    apple: "/app-icon/180",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${readout.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SiteShell>{children}</SiteShell>
        <SyncBridge />
        <ServiceWorker />
        <Analytics />
      </body>
    </html>
  );
}
