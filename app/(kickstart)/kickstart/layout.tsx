import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/kickstart/site-header";
import { SiteFooter } from "@/components/kickstart/site-footer";
import { OsProvider } from "@/components/kickstart/os";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import "./kickstart.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kickstart · Build with AI",
    template: "%s · Kickstart",
  },
  description:
    "A guided setup for the Workpool Kickstart AI class. Create a few accounts, paste one message, and your AI sets up everything else.",
};

export default function RootLayout({ children }: LayoutProps<"/kickstart">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {/* Mac/Windows and Claude/Codex choices are shared by every page, so /build and the rest follow /start. */}
        <OsProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <Analytics />
        </OsProvider>
      </body>
    </html>
  );
}
