import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { HeaderPlayer } from "@/components/audio/HeaderPlayer";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jbm = JetBrains_Mono({
  variable: "--font-jbm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Caio Caminha",
  description:
    "Portfolio of Caio Nascimento Caminha, Software Engineering Student specializing in Data Engineering.",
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
