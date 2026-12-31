import { Suspense } from "react";
import type { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export const metadata: Metadata = {
  title: "About IPDI & The Founder",
  description:
    "Learn about the International Peace & Development Initiative (IPDI), our mission, vision, values, Board of Directors, diaspora team, and Founder Dr. Chris Enoch Anthony Gankon.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About IPDI & The Founder | International Peace & Development Initiative",
    description:
      "Conceived in 2018 and registered in California in 2021 as a 501(c)(3) nonprofit promoting peaceful coexistence and development.",
    url: `${siteUrl}/about`,
    images: [
      {
        url: "/assets/team/ipdi-campaign-2021.jpg",
        width: 1400,
        height: 1050,
        alt: "IPDI Founding Advocacy Campaign 2021",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ivory-100" />}>
      <AboutPageClient />
    </Suspense>
  );
}
