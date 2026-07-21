import type { Metadata } from "next";
import { Inter, Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CursorGlow from "@/components/ui/CursorGlow";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import BackToTop from "@/components/ui/BackToTop";
import { personalInfo } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = "https://nasran-chedaoh.dev";
const title = `${personalInfo.name} ${personalInfo.lastName} — Full Stack Developer`;
const description =
  "Portfolio ของ Nasran Chedaoh นักพัฒนา Full Stack Developer ที่เชี่ยวชาญ React, Next.js และการพัฒนาเว็บแอปพลิเคชันสมัยใหม่";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Nasran Chedaoh",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio",
    "Web Developer Thailand",
  ],
  authors: [{ name: `${personalInfo.name} ${personalInfo.lastName}` }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: `${personalInfo.name} ${personalInfo.lastName}`,
    images: [{ url: "/images/profile.jpg", width: 1200, height: 630 }],
    locale: "th_TH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <SmoothScrollProvider>
          <LoadingScreen />
          <ScrollProgressBar />
          <CursorGlow />
          {children}
          <BackToTop />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
