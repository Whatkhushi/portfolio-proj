import { Schibsted_Grotesk } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const grotesk = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-grotesk" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `${profile.name} | Software Engineer`;

export const metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description: `${profile.headline} ${profile.intro}`,
  openGraph: { title, description: profile.headline, type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#4a1026" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body>{children}</body>
    </html>
  );
}
