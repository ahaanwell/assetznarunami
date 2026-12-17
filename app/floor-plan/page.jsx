import BlogSection from "@/components/BlogsSection";
import FloorPlanPage from "./FloorPlanPage";

const TITLE = "Assetz Naru and Nami Floor Plan | 3 BHK + 3T";
const DESCRIPTION =
  "Assetz Naru and Nami floor plan: 3 BHK + 3T homes in 1,735, 1,926, and 1,945 sq. ft. sizes, across three towers in Hoskote.";
const URL = "https://www.assetznarunami.co/floor-plan";
const IMAGE = "https://www.assetznarunami.co/images/3bhk-3t-floorplan.webp";

export const metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  keywords: [
    "Assetz Naru and Nami floor plan",
    "Assetz Naru and Nami 3 BHK + 3T floor plan",
    "Assetz Naru and Nami 1,735 sq. ft. floor plan",
    "Assetz Naru and Nami 1,926 sq. ft. floor plan",
    "Assetz Naru and Nami 1,945 sq. ft. floor plan",
    "Assetz Naru and Nami unit plan",
    "Assetz Naru and Nami tower plan",
    "Assetz Naru and Nami apartment layout",
    "Assetz Naru and Nami carpet area",
    "apartment floor plan Hoskote Bangalore",
    "3 BHK + 3T floor plan Hoskote",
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
        width: 720,
        height: 400,
        alt: "Assetz Naru and Nami 3 BHK + 3T floor plan, 1,735 sq. ft.",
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
            name: "Floor Plan",
            item: URL,
          },
        ],
      },
      {
        "@type": "ApartmentComplex",
        name: "Assetz Naru and Nami",
        description:
          "Assetz Naru and Nami Codename Sublime offers 3 BHK + 3T apartments in three towers across 11 acres off Madras Road in Hoskote, Bangalore.",
        url: URL,
        image: [
          "https://www.assetznarunami.co/images/3bhk-3t-floorplan.webp",
          "https://www.assetznarunami.co/images/3bhk-3t-2-floorplan.webp",
          "https://www.assetznarunami.co/images/3bhk-3t-3.webp",
        ],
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
            name: "What floor plans are available at Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Assetz Naru and Nami lists three 3 BHK + 3T sizes: 1,735, 1,926, and 1,945 sq. ft.",
            },
          },
          {
            "@type": "Question",
            name: "What is the tower structure of Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The project has three towers with a 2B+G+32/36 floor structure.",
            },
          },
          {
            "@type": "Question",
            name: "What should buyers check in the Assetz Naru and Nami floor plan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Buyers should check the carpet area, room dimensions, natural light, ventilation, balcony access, privacy and the apartment's position within the tower, and confirm them against the official floor plan drawings.",
            },
          },
          {
            "@type": "Question",
            name: "When is possession of Assetz Naru and Nami expected?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The supplied possession timing is December; confirm the year in the registered project schedule.",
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
      <FloorPlanPage />
      <BlogSection/>
    </>
  );
}
