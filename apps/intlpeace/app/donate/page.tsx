import type { Metadata } from "next";
import DonatePageClient from "@/components/DonatePageClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export const metadata: Metadata = {
  title: "Donate & Support Mission Projects",
  description:
    "Support the International Peace & Development Initiative (IPDI), a US 501(c)(3) nonprofit (EIN: 87-1690609). Help fund our 500–1,000 Peace Facilitators Training Initiative ($6M goal), village food relief outreach, and Board-reviewed community projects.",
  alternates: {
    canonical: "/donate",
  },
  openGraph: {
    title: "Donate & Support | International Peace & Development Initiative",
    description:
      "Tax-deductible giving via PayPal or check. Support peacebuilding, training, and humanitarian relief across Nigeria and the Global South.",
    url: `${siteUrl}/donate`,
    images: [
      {
        url: "/assets/blog/grassroots-peacebuilding.jpg",
        width: 1200,
        height: 630,
        alt: "Donate to International Peace & Development Initiative",
      },
    ],
  },
};

export default function DonatePage() {
  return <DonatePageClient />;
}
