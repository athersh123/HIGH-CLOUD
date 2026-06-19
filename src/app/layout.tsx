import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "HighCloud Trading LLC | Heavy Equipment Rental & Logistics — Oman",
  description:
    "HighCloud Trading LLC is Oman's trusted heavy equipment rental and logistics partner. We supply cranes, excavators, JCBs, forklifts, generators, and heavy transport solutions for construction, oil & gas, and marine infrastructure projects.",
  keywords: [
    "heavy equipment rental Oman",
    "crane rental Muscat",
    "excavator hire Oman",
    "JCB rental Oman",
    "forklift rental Oman",
    "generator rental Oman",
    "construction equipment Oman",
    "PDO approved equipment",
    "heavy logistics Oman",
    "HighCloud Trading",
    "equipment leasing Oman",
    "Duqm equipment rental",
    "Sohar crane hire",
    "oil and gas equipment Oman",
    "marine offshore equipment",
  ],
  openGraph: {
    title: "HighCloud Trading LLC | Heavy Equipment Rental & Logistics — Oman",
    description:
      "Powering Oman's Mega Projects — Cranes, Excavators, Generators & Heavy Logistics Solutions",
    type: "website",
    locale: "en_US",
    siteName: "HighCloud Trading LLC",
  },
  twitter: {
    card: "summary_large_image",
    title: "HighCloud Trading LLC | Heavy Equipment Rental",
    description:
      "Powering Oman's Mega Projects — Heavy Equipment Rental & Logistics",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
