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

// Runs before the page paints, so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${hanken.variable} ${mono.variable} ${indic.variable}`}>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
