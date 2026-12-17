import BlogSection from "@/components/BlogsSection";
import LocationPage from "./LocationPage";

const TITLE = "Assetz Naru and Nami Location | Hoskote, Bangalore";
const DESCRIPTION =
  "Assetz Naru and Nami Codename Sublime is located off Madras Road in Hoskote, Bangalore, across 11 acres with three residential towers.";
const URL = "https://www.assetznarunami.co/location";
const IMAGE = "https://www.assetznarunami.co/images/banners/assetznarunami.webp";

export const metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  keywords: [
    "Assetz Naru and Nami location",
    "Assetz Naru and Nami address",
    "Assetz Naru and Nami location map",
    "Assetz Naru and Nami Hoskote Bangalore",
    "Assetz Naru and Nami Madras Road",
    "Assetz Naru and Nami connectivity",
    "Assetz Naru and Nami East Bangalore",
    "apartments in Hoskote Bangalore",
    "launched apartments East Bangalore",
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
        width: 1676,
        height: 875,
        alt: "Assetz Naru and Nami apartments in Hoskote, Bangalore",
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
            name: "Location",
            item: URL,
          },
        ],
      },
      {
        "@type": "ApartmentComplex",
        name: "Assetz Naru and Nami",
        description:
          "Assetz Naru and Nami Codename Sublime is located off Madras Road in Hoskote, Bangalore, across 11 acres with three towers.",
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
            name: "Where is Assetz Naru and Nami located?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Assetz Naru and Nami Codename Sublime is located off Madras Road in Hoskote, Bangalore.",
            },
          },
          {
            "@type": "Question",
            name: "Which developer is developing Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The project is developed by Assetz Property.",
            },
          },
          {
            "@type": "Question",
            name: "What type of residential development is Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The supplied unit details list three 3 BHK + 3T apartment sizes from 1,735 to 1,945 sq. ft.",
            },
          },
          {
            "@type": "Question",
            name: "How large is the project?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The development covers 11 acres and comprises three towers.",
            },
          },
          {
            "@type": "Question",
            name: "What is the possession timeline?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The supplied possession timing is December; the year should be confirmed in the registered project schedule.",
            },
          },
          {
            "@type": "Question",
            name: "How should buyers evaluate the location?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Buyers should examine the project's approach roads, daily commuting routes, nearby essential services, public transport availability, and actual travel times.",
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
      <LocationPage />
      <BlogSection/>
    </>
  );
}
