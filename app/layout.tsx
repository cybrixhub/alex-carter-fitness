import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Alex Carter | Human Performance & Fitness Coach";
const description =
  "Discover a complete approach to fitness, nutrition, weight loss, strength training, martial arts, yoga, and personal transformation with Alex Carter.";

export const metadata: Metadata = {
  metadataBase: new URL("https://builtdifferent.example"),
  title: {
    default: title,
    template: "%s | Alex Carter — Built Different",
  },
  description,
  applicationName: "Built Different",
  authors: [{ name: "Alex Carter" }],
  keywords: [
    "personal trainer",
    "human performance coach",
    "strength training",
    "weight loss coaching",
    "nutrition guidance",
    "boxing",
    "kickboxing",
    "yoga and mobility",
    "online fitness coaching",
    "Built Different book",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Built Different — Alex Carter",
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Alex Carter, human performance coach, in a dark studio portrait beside the words Built Different.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#101310",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} ${instrument.variable} antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
