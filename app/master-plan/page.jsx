import BlogSection from "@/components/BlogsSection";
import MasterPlanPage from "./MasterPlanPage";

const TITLE = "Assetz Naru and Nami Master Plan | 11 Acres, 3 Towers";
const DESCRIPTION =
  "Assetz Naru and Nami master plan: three towers on 11 acres, 2B+G+32/36 floors, 81% open spaces, and amenities in Hoskote, Bangalore.";
const URL = "https://www.assetznarunami.co/master-plan";
const IMAGE = "https://www.assetznarunami.co/images/master-plan.webp";

export const metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  keywords: [
    "Assetz Naru and Nami master plan",
    "Assetz Naru and Nami site plan",
    "Assetz Naru and Nami site layout",
    "Assetz Naru and Nami tower layout",
    "Assetz Naru and Nami land area",
    "Assetz Naru and Nami open space",
    "Assetz Naru and Nami 3 towers",
    "Assetz Naru and Nami 81% open spaces",
    "master plan Hoskote apartments",
    "residential master plan Hoskote Bangalore",
  ],

  alternates: {
    canonical: URL,
  },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Assetz Naru and Nami",
    images: [
      {
        url: IMAGE,
        width: 1248,
        height: 768,
        alt: "Assetz Naru and Nami master plan with three towers and open spaces",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },

  category: "Real Estate",
};

export default function page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.assetznarunami.co/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Master Plan",
            item: URL,
          },
        ],
      },
      {
        "@type": "ApartmentComplex",
        name: "Assetz Naru and Nami",
        description:
          "Assetz Naru and Nami Codename Sublime is a launched residential development across 11 acres off Madras Road in Hoskote, with three towers and 81% open spaces.",
        url: URL,
        image: IMAGE,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Off Madras Road, Hoskote",
          addressLocality: "Hoskote",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the land area of Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Assetz Naru and Nami spans 11 acres off Madras Road in Hoskote, Bangalore.",
            },
          },
          {
            "@type": "Question",
            name: "How many towers and apartments are in the Assetz Naru and Nami master plan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The master plan includes three residential towers with a 2B+G+32/36 floor structure.",
            },
          },
          {
            "@type": "Question",
            name: "How much open space does Assetz Naru and Nami have?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Assetz Naru and Nami has a stated open space allocation of 81%.",
            },
          },
          {
            "@type": "Question",
            name: "What should buyers check in the Assetz Naru and Nami master plan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Buyers should check the site boundaries, tower positioning, open space allocation, building configuration, residential distribution and internal circulation shown in the approved drawing.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}
