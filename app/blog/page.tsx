import type { Metadata } from "next";
import BlogListingClient from "@/components/BlogListingClient";

export const metadata: Metadata = {
  title: "Blog & Essays | Public Commentaries, Faith & Governance",
  description:
    "Public essays, theological reflections, and peacebuilding missiology by Chris Enoch Anthony Gankon, President/CEO of the International Peace & Development Initiative.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Essays | Chris Enoch Anthony Gankon",
    description:
      "Public essays, theological reflections, and peacebuilding missiology examining African Christianity, governance, and intercultural leadership.",
    url: "/blog",
    images: [
      {
        url: "/assets/blog/youth-civic-movement.jpg",
        width: 1200,
        height: 630,
        alt: "Chris Gankon Public Essays & Commentaries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Essays | Chris Enoch Anthony Gankon",
    description:
      "Public essays, theological reflections, and peacebuilding missiology examining African Christianity, governance, and intercultural leadership.",
    images: ["/assets/blog/youth-civic-movement.jpg"],
  },
};

export default function BlogPage() {
  return <BlogListingClient />;
}
