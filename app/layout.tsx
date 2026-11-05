import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chrisgankon.com";

export const viewport: Viewport = {
  themeColor: "#081726",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chris Enoch Anthony Gankon | Faith. Culture. Public Life.",
    template: "%s | Chris Enoch Anthony Gankon",
  },
  description:
    "Intercultural scholar, educator, consultant, and author bridging academic inquiry, Christian ministry, and the public square for thoughtful leadership and meaningful societal transformation.",
  keywords: [
    "Chris Enoch Anthony Gankon",
    "Chris Gankon",
    "Faith Culture Public Life",
    "African Christianity",
    "Intercultural Leadership",
    "Peacebuilding Nigeria",
    "International Peace and Development Initiative",
    "IPDI",
    "Public Discipleship",
    "Public Consultation",
    "Christian Higher Education",
    "Daystar University",
    "Biola Global Leader",
  ],
  authors: [{ name: "Chris Enoch Anthony Gankon", url: siteUrl }],
  creator: "Chris Enoch Anthony Gankon",
  publisher: "Chris Enoch Anthony Gankon",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/assets/logo.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/assets/logo.svg", sizes: "180x180", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Chris Enoch Anthony Gankon | Scholar · Educator · Consultant · Author",
    description:
      "Bridging academic inquiry, Christian ministry, and the public square for thoughtful leadership and meaningful transformation.",
    url: siteUrl,
    siteName: "Chris Enoch Anthony Gankon",
    images: [
      {
        url: "/assets/about.png",
        width: 1200,
        height: 630,
        alt: "Chris Enoch Anthony Gankon - Faith, Culture, Public Life",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chris Enoch Anthony Gankon | Scholar · Educator · Consultant · Author",
    description:
      "Bridging academic inquiry, Christian ministry, and the public square for thoughtful leadership and meaningful transformation.",
    images: ["/assets/about.png"],
    creator: "@chrisgankon",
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
  category: "Leadership, Public Life & Higher Education",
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
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Chris Enoch Anthony Gankon",
        givenName: "Chris Enoch Anthony",
        familyName: "Gankon",
        jobTitle: "President & CEO",
        worksFor: {
          "@type": "Organization",
          name: "International Peace and Development Initiative",
          url: "https://intlpeace.org",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Biola University (Cook School of Intercultural Studies)",
          },
          { "@type": "CollegeOrUniversity", name: "Daystar University" },
          {
            "@type": "CollegeOrUniversity",
            name: "ECWA Theological Seminary Kagoro",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Ahmadu Bello University",
          },
        ],
        knowsAbout: [
          "Intercultural Leadership",
          "African Christianity",
          "Public Discipleship",
          "Peacebuilding and Conflict Mediation",
          "Higher Education Pedagogy",
        ],
        url: siteUrl,
        image: `${siteUrl}/assets/about.png`,
        sameAs: ["https://intlpeace.org"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Chris Enoch Anthony Gankon",
        description:
          "Bridging academic inquiry, Christian ministry, and the public square for thoughtful leadership and societal transformation.",
        publisher: {
          "@id": `${siteUrl}/#person`,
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
      <body className="antialiased selection:bg-gold-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
