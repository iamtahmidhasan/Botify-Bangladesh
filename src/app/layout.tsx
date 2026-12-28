import type { Metadata } from "next";
import { Hind_Siliguri, Inter, Montserrat } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Botify Bangladesh — Nationwide Polytechnic Robotics Network",
    template: "%s — Botify Bangladesh",
  },
  description:
    "Botify Bangladesh (বটিফাই বাংলাদেশ) — Nationwide Polytechnic Robotics Network. 100% non-political, free, hands-on robotics, electronics & practical engineering community across Bangladesh. Learn • Build • Lead.",
  keywords: [
    "Botify Bangladesh",
    "বটিফাই বাংলাদেশ",
    "Polytechnic Robotics Bangladesh",
    "Robotics Community Bangladesh",
    "Electronics & Embedded Systems",
    "Arduino ESP32 Bangladesh",
    "Polytechnic Engineering Network",
  ],
  authors: [{ name: "Botify Bangladesh Headquarters", url: siteUrl }],
  creator: "Botify Bangladesh",
  publisher: "Botify Bangladesh",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Botify Bangladesh",
    title: "Botify Bangladesh — Nationwide Polytechnic Robotics Network",
    description:
      "100% Non-Political, Free, Hands-On Polytechnic Robotics, Electronics & Practical Engineering Community in Bangladesh. Learn • Build • Lead.",
    images: [
      {
        url: "/images/asset-3.jpg",
        width: 1200,
        height: 630,
        alt: "Botify Bangladesh — Nationwide Polytechnic Robotics Network",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Botify Bangladesh — Nationwide Polytechnic Robotics Network",
    description:
      "100% Non-Political, Free, Hands-On Polytechnic Robotics, Electronics & Practical Engineering Community. Learn • Build • Lead.",
    images: ["/images/asset-3.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Botify Bangladesh",
  alternateName: "বটিফাই বাংলাদেশ",
  url: siteUrl,
  logo: `${siteUrl}/images/logo-transparent.png`,
  email: "botifybd@gmail.com",
  description:
    "Nationwide Polytechnic Robotics Network in Bangladesh. 100% non-political, free, hands-on robotics, electronics & practical engineering community.",
  sameAs: [
    "https://www.facebook.com/botifybd/",
    "https://www.instagram.com/botifybd/",
    "https://botifybd.com",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hindSiliguri.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
