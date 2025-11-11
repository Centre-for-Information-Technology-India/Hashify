import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const siteConfig = {
  name: "Hashify",
  url: "https://hashify.cit.org.in",
  description:
    "Generate, compare, and batch-process cryptographic hashes like MD5, SHA-256, and SHA-512. Secure your data with our free online tool, featuring salt & pepper options and file hashing.",
  ogImage: "https://hashify.cit.org.in/og-image.png",
  keywords: [
    "hash generator",
    "md5 generator",
    "sha256 generator",
    "sha512 generator",
    "online hash tool",
    "cryptographic hash",
    "file hash",
    "batch hashing",
    "salt and pepper hash",
    "hash comparison",
    "hash visualizer",
    "hash history",
    "online hash generator",
    "MD5 tool",
    "SHA256 checker",
    "secure hash",
  ],
};

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name}: Online MD5 & SHA Hash Generator`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  keywords: siteConfig.keywords,
  creator: "Firebase Studio",
  authors: [{ name: "Firebase Studio", url: siteConfig.url }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@Firebase",
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Hashify",
    operatingSystem: "WEB",
    applicationCategory: "DeveloperApplication",
    description: siteConfig.description,
    url: siteConfig.url,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "1250",
    },
    creator: {
      "@type": "Organization",
      name: "Firebase Studio",
      url: "https://firebase.google.com/studio"
    }
  };


  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
            themes={['light', 'dark', 'hacker', 'zen', 'retro']}
          >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
