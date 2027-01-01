import { Hanken_Grotesk, Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";
import Connect from "@/components/Connect";
import Dock from "@/components/Dock";
import Header from "@/components/Header";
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
  title: { default: title, template: `%s | ${profile.name}` },
  description: `${intro.greeting} ${intro.line}`,
  openGraph: { title, description: profile.summary, type: "website" },
  twitter: { card: "summary_large_image" },
};

// Runs before the page paints, so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"?"dark":"light"`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${inter.variable} ${hanken.variable} ${mono.variable} ${indic.variable}`}>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <div className="bg-grid pointer-events-none fixed inset-0" aria-hidden="true" />
        <Header />
        <main className="relative">
          {children}
          <Connect />
        </main>
        <footer className="relative border-t border-line px-4 pt-16 pb-32 text-center">
          <p className="bg-linear-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text pb-2 font-display text-2xl font-bold text-transparent sm:text-5xl">Thanks for visiting my portfolio!</p>
          <p className="mt-4 text-sm font-medium">Designed and built by {profile.name}</p>
        </footer>
        <Dock />
      </body>
    </html>
  );
}
