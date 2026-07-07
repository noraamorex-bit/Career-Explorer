import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompareTray } from "@/components/career/CompareButton";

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
  title: {
    default: "Career Explorer — Discover your future",
    template: "%s · Career Explorer",
  },
  description:
    "An interactive universe of careers for students in Grades 6–12. Explore, compare and map your path from school to your dream career.",
  keywords: [
    "career explorer",
    "careers for students",
    "career guidance",
    "student roadmap",
    "career universe",
  ],
  openGraph: {
    title: "Career Explorer — Discover your future",
    description:
      "Explore an interactive universe of careers, follow visual roadmaps, and find the path that fits you.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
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
      </body>
    </html>
  );
}
