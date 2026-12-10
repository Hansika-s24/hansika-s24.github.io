import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });
const tight = Inter_Tight({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-tight", display: "swap" });

const description =
  "Sravya Hansika Samayamantri: full-stack & security engineer. M.S. Cybersecurity at USF. Builder of Fludd (Best Overall, HackJam '26), CloudSentinel and SentinelXDR.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hansika-s24.github.io"),
  title: `${profile.name} · ${profile.role}`,
  description,
  openGraph: { title: `${profile.name} · ${profile.role}`, description, type: "website" },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='5' y='2' width='22' height='28' rx='4' fill='%23ffffff'/%3E%3Crect x='12' y='5' width='8' height='2.5' rx='1.2' fill='%2300463c'/%3E%3Ccircle cx='16' cy='15' r='4.5' fill='%2300463c'/%3E%3Crect x='9' y='22' width='14' height='3' rx='1.5' fill='%23ff6f59'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { themeColor: "#00463C", colorScheme: "dark" };

// Runs before paint: skip the boot loader on repeat visits in this tab.
const bootScript = `try{if(sessionStorage.getItem('booted'))document.documentElement.classList.add('booted')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${tight.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-coral focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
