import type { Metadata } from "next";
import { fraunces, geist } from "@/lib/fonts";
import { siteConfig } from "@/data/site-config";
import { LoadingProvider } from "@/components/providers/loading-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { CursorProvider } from "@/components/providers/cursor-provider";
import { MotionConfigProvider } from "@/components/providers/motion-config-provider";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { ScrollProgressBar } from "@/components/ui/scroll-progress-bar";
import { NoiseOverlay } from "@/components/ui/noise-overlay";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: ["Product Designer", "UI UX Designer", "Portfolio", "Kamran Khan", "Design Engineer"],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink-950 text-fg">
        <LoadingProvider>
          <MotionConfigProvider>
            <SmoothScrollProvider>
              <CursorProvider>
                <NoiseOverlay />
                <ScrollProgressBar />
                <Nav />
                <main className="flex-1">{children}</main>
                <Footer />
              </CursorProvider>
            </SmoothScrollProvider>
          </MotionConfigProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
