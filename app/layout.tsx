import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "Batch '26 | BS Bioinformatics Yearbook",
    template: "%s | Batch '26 BS Bioinformatics"
  },
  description: "Digital yearbook and memory archive for BS Bioinformatics Batch 2022-2026. Relive our coding nights, wet lab struggles, and graduation moments.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "Batch '26 | BS Bioinformatics Yearbook",
    description: "Digital yearbook and memory archive for BS Bioinformatics Batch 2022-2026",
    url: "/",
    siteName: "BS Bioinformatics Batch 2022-2026 Yearbook",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcqPjAbKeHdhbKHHRK2Xvmvz4mKVpDI8pt32Hi6qn8DaXwTkfl1StQy8JYFND0-MrHd3TL04EcafBJjukbImnXNESBmLGl7hrqRNWTK3LqM9SzwbHHHU9nsAiUIGdDxgOcahyG0CzcvvOXx1CAJFUiW1lVsIz98nDoKpTsAKLEajrBbV-HL3HA0EORyIP7LrwdLA1YXb587r6t50o49MILSg0lKESaLH9AbJ1FSCMz145dQr1Z4Hw-GO0FDJ_SJA-30b6NW7_DMNo",
        width: 1200,
        height: 630,
        alt: "BS Bioinformatics Batch 2022-2026 Class photo",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Batch '26 | BS Bioinformatics Yearbook",
    description: "Digital yearbook and memory archive for BS Bioinformatics Batch 2022-2026",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuCcqPjAbKeHdhbKHHRK2Xvmvz4mKVpDI8pt32Hi6qn8DaXwTkfl1StQy8JYFND0-MrHd3TL04EcafBJjukbImnXNESBmLGl7hrqRNWTK3LqM9SzwbHHHU9nsAiUIGdDxgOcahyG0CzcvvOXx1CAJFUiW1lVsIz98nDoKpTsAKLEajrBbV-HL3HA0EORyIP7LrwdLA1YXb587r6t50o49MILSg0lKESaLH9AbJ1FSCMz145dQr1Z4Hw-GO0FDJ_SJA-30b6NW7_DMNo"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${syne.variable} ${plusJakartaSans.variable} font-body-md text-on-background min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
