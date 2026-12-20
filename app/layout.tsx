import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "TypeScript full-stack engineer from Tashkent, Uzbekistan. Web, mobile, TV and desktop apps with their backends, in one language. Founder of MovieGo.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shoxruxasadov.uz"),
  title: "Shoxrux Asadov · TypeScript full-stack engineer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Shoxrux Asadov",
    title: "Shoxrux Asadov · TypeScript full-stack engineer",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#050507",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
