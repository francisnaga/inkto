import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/auth-context";
import { ServiceWorkerRegister } from "@/components/sw-register";
import { FetchInterceptor } from "@/components/fetch-interceptor";

export const metadata: Metadata = {
  metadataBase: new URL("https://inkto.jointaccount.org"),
  title: "Inkto — Handwriting to Text OCR & Audio Transcription to Word & PDF",
  description:
    "Convert messy handwritten notes, cursive notebooks, court affidavits, scanned PDFs, and WhatsApp voice notes into clean, editable Word (.docx), PDF, and TXT documents.",
  keywords: [
    "handwriting to text",
    "cursive OCR",
    "handwriting OCR scanner",
    "legal document transcription",
    "handwritten affidavit to Word",
    "voice note transcription",
    "WhatsApp audio to text",
    "Igbo handwriting to text",
    "scan to Word docx",
    "Inkto",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/inkto-app-icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/inkto-app-icon-512x512.png", sizes: "512x512" },
    ],
  },
  openGraph: {
    title: "Inkto — Handwriting & Audio to Editable Text",
    description:
      "Turn messy cursive handwriting, legal affidavits, scans, and voice recordings into formatted Word (.docx) and PDF documents.",
    url: "https://inkto.jointaccount.org",
    siteName: "Inkto",
    images: [
      {
        url: "/inkto-feature-graphic-1024x500.png",
        width: 1024,
        height: 500,
        alt: "Inkto — Handwriting & Audio to Editable Text",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inkto — Handwriting & Audio to Editable Text",
    description:
      "Turn messy cursive handwriting, legal affidavits, scans, and voice recordings into formatted Word (.docx) and PDF documents.",
    images: ["/inkto-feature-graphic-1024x500.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0E11",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

const softwareAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Inkto: Handwriting to Text OCR",
  operatingSystem: "Android, Web",
  applicationCategory: "ProductivityApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  downloadUrl: "https://play.google.com/store/apps/details?id=com.inkto.app",
  url: "https://inkto.jointaccount.org",
  description:
    "Convert messy handwritten notes, cursive notebooks, court affidavits, scans, and voice memos into clean editable Word (.docx), PDF, and TXT documents.",
  publisher: {
    "@type": "Organization",
    name: "Naga Labs",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd) }}
        />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        <FetchInterceptor />
        <AuthProvider>
          {children}
        </AuthProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
