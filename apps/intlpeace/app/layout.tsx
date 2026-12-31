import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export const viewport: Viewport = {
  themeColor: "#0F2D22",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "International Peace & Development Initiative (IPDI) | intlpeace.org",
    template: "%s | International Peace & Development Initiative",
  },
  description:
    "US-registered nonprofit (EIN: 87-1690609) founded by Dr. Chris Enoch Anthony Gankon and Esther Gankon, advocating for peace, civilian protection, human rights, democratic accountability, and sustainable development across Nigeria, Africa, and the Global South.",
  keywords: [
    "International Peace and Development Initiative",
    "IPDI",
    "intlpeace.org",
    "Chris Gankon",
    "Esther Gankon",
    "Nigeria peacebuilding",
    "IEMAU-Nigeria",
    "2027 Nigerian general election",
    "Global South advocacy",
    "Human rights Nigeria",
    "Civilian protection",
    "Interfaith peacebuilding",
  ],
  authors: [{ name: "International Peace & Development Initiative", url: siteUrl }],
  creator: "International Peace & Development Initiative",
  publisher: "International Peace & Development Initiative",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/assets/ipdi-logo.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/assets/ipdi-logo.svg", sizes: "180x180", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "International Peace & Development Initiative (IPDI)",
    description:
      "Advocating for lasting peace, human dignity, civilian protection, and credible democratic governance across Nigeria, Africa, and the Global South.",
    url: siteUrl,
    siteName: "International Peace & Development Initiative",
    images: [
      {
        url: "/assets/blog/nigeria-national-assembly.jpg",
        width: 1200,
        height: 630,
        alt: "International Peace & Development Initiative — Peace, Dignity & Democratic Accountability",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "International Peace & Development Initiative (IPDI)",
    description:
      "Building lasting peace, human dignity & democratic accountability across Nigeria, Africa, and the Global South.",
    images: ["/assets/blog/nigeria-national-assembly.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NGO",
        "@id": `${siteUrl}/#organization`,
        name: "International Peace & Development Initiative",
        alternateName: "IPDI",
        url: siteUrl,
        logo: `${siteUrl}/assets/ipdi-logo.svg`,
        taxID: "87-1690609",
        foundingDate: "2021",
        email: "interpeacedev@gmail.com",
        telephone: "+1-626-365-3497",
        address: [
          {
            "@type": "PostalAddress",
            streetAddress: "21221 S. Western Ave., Suite 110",
            addressLocality: "Torrance",
            addressRegion: "CA",
            postalCode: "90501",
            addressCountry: "US",
          },
          {
            "@type": "PostalAddress",
            postOfficeBoxNumber: "1761",
            addressLocality: "La Mirada",
            addressRegion: "CA",
            postalCode: "90638-1761",
            addressCountry: "US",
          },
        ],
        founders: [
          {
            "@type": "Person",
            name: "Dr. Chris Enoch Anthony Gankon",
            jobTitle: "Co-Founder & President/CEO",
            url: "https://chrisgankon.com",
          },
          {
            "@type": "Person",
            name: "Esther Gankon",
            jobTitle: "Co-Founder",
          },
        ],
        areaServed: [
          "Nigeria",
          "Kenya",
          "South Africa",
          "Democratic Republic of the Congo",
          "Sub-Saharan Africa",
          "Global South",
        ],
        sameAs: ["https://chrisgankon.com"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "International Peace & Development Initiative",
        description:
          "Official digital headquarters of IPDI — open letters, peacebuilding initiatives, and policy insights for Nigeria, Africa, and the Global South.",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-gold-500 selection:text-forest-950">
        {children}
      </body>
    </html>
  );
}
