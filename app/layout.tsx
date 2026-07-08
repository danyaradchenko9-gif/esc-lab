import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esclab.dev"),
  title: "Esc. Lab - Websites, Apps, Bots & Automation",
  description:
    "Esc. Lab creates websites, app designs, full-stack products, Telegram bots, automation tools, bug fixes, and crypto trading assistant bots.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Esc. Lab - Websites, Apps, Bots & Automation",
    description:
      "Esc. Lab creates websites, app designs, full-stack products, Telegram bots, automation tools, bug fixes, and crypto trading assistant bots.",
    url: "https://esclab.dev",
    siteName: "Esc. Lab",
    images: [
      {
        url: "/assets/esclab-logo.png",
        width: 1200,
        height: 1200,
        alt: "Esc. Lab ink eye logo"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Esc. Lab - Websites, Apps, Bots & Automation",
    description:
      "Esc. Lab creates websites, app designs, full-stack products, Telegram bots, automation tools, bug fixes, and crypto trading assistant bots.",
    images: ["/assets/esclab-logo.png"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f8f4"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(function(){try{var stored=localStorage.getItem('esc-lab-theme');var dark=stored==='dark';var root=document.documentElement;root.classList.toggle('dark',dark);root.style.colorScheme=dark?'dark':'light';}catch(e){}})();`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
