import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// Self-hosted Google Fonts (latin subset, SIL OFL). Loading them from Google at
// build time made Vercel builds fail intermittently inside next/font/google.
const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Regular-latin.woff2",
  variable: "--font-bebas",
  weight: "400",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk-Variable-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter-Variable-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Tints the mobile browser chrome (Safari/Chrome address bar) to match the site
  themeColor: "#0a0005",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: { default: "Human Wannabes", template: "%s | Human Wannabes" },
  description:
    "Philadelphia cover band playing anime, game, and vocaloid music. 60K+ online following, 300K+ views.",
  icons: {
    icon: "/icon.png?v=3",
    shortcut: "/icon.png?v=3",
    apple: "/icon.png?v=3",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="c"
      data-scroll-behavior="smooth"
      className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="flex flex-col min-h-svh" style={{ background: "var(--bg-base)" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
