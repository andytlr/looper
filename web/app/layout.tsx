import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../../electron/src/renderer/src/styles.css";
import "../../electron/src/renderer/src/accountDialog.css";
import "./globals.css";

const siteTitle = "Looper — Notebook calculations that change over time";
const siteDescription =
  "Looper is an open-source notebook calculator for Mac. Write natural, readable calculations and use the magic word loop to model how values change over time.";

export const metadata: Metadata = {
  applicationName: "Looper",
  alternates: {
    canonical: "/"
  },
  authors: [{ name: "Ryan O'Rourke", url: "https://www.rourkery.com/" }],
  description: siteDescription,
  metadataBase: new URL("https://looper.app"),
  openGraph: {
    description: siteDescription,
    images: [
      {
        alt: "Looper homepage showing notebook calculation examples in dark mode",
        height: 1260,
        url: "/marketing/social-card.png",
        width: 2400
      }
    ],
    locale: "en_US",
    siteName: "Looper",
    title: siteTitle,
    type: "website",
    url: "/"
  },
  title: siteTitle,
  twitter: {
    card: "summary_large_image",
    description: siteDescription,
    images: ["/marketing/social-card.png"],
    title: siteTitle
  }
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  viewportFit: "cover",
  themeColor: [
    { color: "#171717", media: "(prefers-color-scheme: dark)" },
    { color: "#f7f7f7", media: "(prefers-color-scheme: light)" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
