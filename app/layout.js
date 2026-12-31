import { Hanken_Grotesk, Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";
import { intro, profile } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const indic = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-indic", preload: false });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `${profile.name} | ${profile.role}`;

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description: `${intro.greeting} ${intro.line}`,
  openGraph: { title, description: profile.summary, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#faf8ff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${hanken.variable} ${mono.variable} ${indic.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
