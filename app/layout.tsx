import type { Metadata } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const title = "Adinath Nannavare — Software Developer & Data Analytics";
const description =
  "Portfolio of Adinath Shyam Nannavare — a software developer with an MBA in Marketing, building practical tools with Python, SQL, Excel and Power BI.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Adinath Nannavare — Portfolio",
  authors: [{ name: "Adinath Shyam Nannavare" }],
  creator: "Adinath Shyam Nannavare",
  keywords: [
    "Adinath Nannavare",
    "Software Developer",
    "Data Analytics",
    "Python",
    "SQL",
    "Power BI",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Adinath Nannavare — Portfolio",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
