import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { HeaderPlayer } from "@/components/audio/HeaderPlayer";
import raw from "../../content.json";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jbm = JetBrains_Mono({
  variable: "--font-jbm",
  subsets: ["latin"],
});

const title = "Caio Caminha — Data Engineer";

export const metadata: Metadata = {
  metadataBase: new URL("https://caiocaminha.vercel.app"),
  title,
  description: raw.hero.headline.en,
  openGraph: { title, description: raw.hero.headline.en, url: "/", siteName: "Caio Caminha", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${plex.variable} ${jbm.variable} font-sans antialiased bg-bg text-text`}
      >
        <SiteThemeProvider>
          <LanguageProvider>
            <SmoothScroll>
              <SiteHeader playerSlot={<HeaderPlayer />} />
              <main className="min-h-screen">{children}</main>
              <Footer />
            </SmoothScroll>
          </LanguageProvider>
        </SiteThemeProvider>
      </body>
    </html>
  );
}
