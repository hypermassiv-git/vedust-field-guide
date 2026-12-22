import type { Metadata } from "next";
import { Cinzel, Quicksand } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Disclaimer } from "@/components/Disclaimer";
import "./globals.css";

const quicksand = Quicksand({ subsets: ["latin"], variable: "--font-quicksand" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-cinzel" });

const TITLE = "The veDUST Field Guide";
const DESCRIPTION = "Every veDUST character, frame, Legendary path and Character Magic item, explained simply.";

export const metadata: Metadata = {
  metadataBase: new URL("https://vedustguide.neverland.money"),
  title: { default: TITLE, template: `%s | ${TITLE}` },
  description: DESCRIPTION,
  // Used for link previews in X, Telegram, Discord, iMessage and Slack. "./" is each page's own address.
  openGraph: { type: "website", url: "./", siteName: TITLE, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${quicksand.variable} ${cinzel.variable}`}>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads. */}
      <body className="font-sans antialiased" suppressHydrationWarning>
        <div className="relative isolate overflow-x-clip pb-24 md:pb-0">
          <Nav />
          {children}
          <Disclaimer />
        </div>
      </body>
    </html>
  );
}
