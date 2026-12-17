import BlogSection from "@/components/BlogsSection";
import AmenitiesPage from "./AmenitiesPage";

const TITLE = "Assetz Naru and Nami Amenities | Hoskote";
const DESCRIPTION =
  "Assetz Naru and Nami amenities include a 32,071+ sq. ft. clubhouse, 30+ lifestyle amenities, half-Olympic pool, sports courts, and 81% open spaces in Hoskote.";
const URL = "https://www.assetznarunami.co/amenities";
const IMAGE = "https://www.assetznarunami.co/images/master-plan.webp";

export const metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  keywords: [
    "Assetz Naru and Nami amenities",
    "Assetz Naru and Nami clubhouse",
    "Assetz Naru and Nami half-Olympic pool",
    "Assetz Naru and Nami outdoor fitness",
    "Assetz Naru and Nami sports courts",
    "Assetz Naru and Nami pets park",
    "Assetz Naru and Nami open space",
    "Assetz Naru and Nami 81% open spaces",
    "Assetz Naru and Nami high-street retail",
    "apartment amenities Hoskote Bangalore",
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
        alt: "Assetz Naru and Nami master plan and amenities in Hoskote",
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

const amenity = (name) => ({ "@type": "LocationFeatureSpecification", name, value: true });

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
            name: "Amenities",
            item: URL,
          },
        ],
      },
      {
        "@type": "ApartmentComplex",
        name: "Assetz Naru and Nami",
        description:
          "Assetz Naru and Nami has a 32,071+ sq. ft. clubhouse, 30+ lifestyle amenities, a half-Olympic pool, sports courts, and 81% open spaces.",
        url: URL,
        image: IMAGE,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Off Madras Road, Hoskote",
          addressLocality: "Hoskote",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        amenityFeature: [
          amenity("32,071+ sq. ft. clubhouse"),
          amenity("Half-Olympic swimming pool"),
          amenity("Futsal and half-basketball courts"),
          amenity("Pickleball and padel tennis courts"),
          amenity("Box cricket and tennis courts"),
          amenity("Outdoor gym and meditation deck"),
          amenity("Jogging and bicycle tracks"),
          amenity("Pets' park"),
          amenity("Kids' and toddlers' play areas"),
          amenity("22,513+ sq. ft. high-street retail"),
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What are the main amenities at Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The project lists a 32,071+ sq. ft. clubhouse, a half-Olympic pool, sports courts, an outdoor gym, meditation deck, play areas, pets' park, and 81% open spaces.",
            },
          },
          {
            "@type": "Question",
            name: "Does Assetz Naru and Nami have a swimming pool?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. The supplied details list a half-Olympic swimming pool.",
            },
          },
          {
            "@type": "Question",
            name: "What outdoor spaces and facilities are listed?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The supplied master plan includes outdoor fitness, walking and cycling tracks, play areas, a pets' park, and community spaces.",
            },
          },
          {
            "@type": "Question",
            name: "What is the open space allocation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The project has a stated open space allocation of 81% across its 11-acre development.",
            },
          },
          {
            "@type": "Question",
            name: "What retail and lift details are listed?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The project includes 22,513+ sq. ft. of high-street retail and lists five lifts per floor.",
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
      <AmenitiesPage />
      <BlogSection/>
    </>
  );
}
