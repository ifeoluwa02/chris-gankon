import type { Metadata } from "next";
import IpdiInsightsClient from "@/components/IpdiInsightsClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://intlpeace.org";

export const metadata: Metadata = {
  title: "Peace & Policy Insights",
  description:
    "Recovered essays, commentaries, and conflict analyses from the International Peace & Development Initiative (IPDI) covering Nigerian governance, African Christianity, intercultural leadership, and grassroots peacebuilding.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Peace & Policy Insights | IPDI",
    description:
      "Public commentaries and analyses from the International Peace & Development Initiative.",
    url: `${siteUrl}/insights`,
    images: [
      {
        url: "/assets/blog/grassroots-peacebuilding.jpg",
        width: 1200,
        height: 630,
        alt: "IPDI Peace & Policy Insights",
      },
    ],
  },
};

export default function InsightsPage() {
  return <IpdiInsightsClient />;
}
