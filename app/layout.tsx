import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

const description =
  "Sravya Hansika Samayamantri: full-stack & security engineer. M.S. Cybersecurity at USF. Builder of Fludd (Best Overall, HackJam '26), CloudSentinel and SentinelXDR.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hansika-s24.github.io"),
  title: `${profile.name} · ${profile.role}`,
  description,
  openGraph: { title: `${profile.name} · ${profile.role}`, description, type: "website" },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230B0B0D'/%3E%3Cpath d='m8 11 5 5-5 5M16 22h8' stroke='%233DDC84' stroke-width='3' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = { themeColor: "#0B0B0D", colorScheme: "dark" };

// Runs before paint: skip the boot loader on repeat visits in this tab.
const bootScript = `try{if(sessionStorage.getItem('booted'))document.documentElement.classList.add('booted')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
