import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompareTray } from "@/components/career/CompareButton";
import { ServiceWorker } from "@/components/pwa/ServiceWorker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://career-explorer.app"),
  applicationName: "Career Explorer",
  title: {
    default: "Career Explorer — Discover your future",
    template: "%s · Career Explorer",
  },
  description:
    "An interactive universe of careers for students in Grades 6–12. Take the aptitude test, explore, compare and map your path from school to your dream career.",
  keywords: [
    "career explorer",
    "career aptitude test",
    "careers for students",
    "commerce careers",
    "science careers",
    "career guidance",
    "student roadmap",
    "career universe",
  ],
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Career Explorer",
  },
  formatDetection: { telephone: false },
  openGraph: {
    title: "Career Explorer — Discover your future",
    description:
      "Take the career aptitude test, explore an interactive universe of careers, follow visual roadmaps, and find the path that fits you.",
    type: "website",
    siteName: "Career Explorer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Explorer — Discover your future",
    description:
      "Take the career aptitude test and find the careers that fit you — built for students in Grades 6–12.",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <CompareTray />
        <Footer />
        <ServiceWorker />
      </body>
    </html>
  );
}
