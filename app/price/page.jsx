import BlogSection from "@/components/BlogsSection";
import PricePage from "./PricePage";

const TITLE = "Assetz Naru and Nami Price List | 3 BHK + 3T";
const DESCRIPTION =
  "Assetz Naru and Nami launched 3 BHK + 3T apartment prices: 1,735 sq. ft. from ₹1.84 Cr*, 1,926 sq. ft. from ₹2.02 Cr*, and 1,945 sq. ft. from ₹2.04 Cr*.";
const URL = "https://www.assetznarunami.co/price";
const IMAGE = "https://www.assetznarunami.co/images/assetznarunami-price.webp";

export const metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  keywords: [
    "Assetz Naru and Nami price",
    "Assetz Naru and Nami price list",
    "Assetz Naru and Nami 3 BHK price",
    "Assetz Naru and Nami 3 BHK + 3T price",
    "Assetz Naru and Nami 1,735 sq. ft. price",
    "Assetz Naru and Nami 1,926 sq. ft. price",
    "Assetz Naru and Nami 1,945 sq. ft. price",
    "Assetz Naru and Nami price per sq ft",
    "Assetz Naru and Nami cost sheet",
    "Assetz Naru and Nami price comparison",
    "Assetz Naru and Nami apartment cost",
    "apartment price Hoskote Bangalore",
    "launched apartment price East Bangalore",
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
        width: 1400,
        height: 850,
        alt: "Assetz Naru and Nami price list for 3 BHK + 3T apartments",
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

export default function Page() {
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
            name: "Price",
            item: URL,
          },
        ],
      },
      {
        "@type": "ApartmentComplex",
        name: "Assetz Naru and Nami",
        description:
          "Assetz Naru and Nami Codename Sublime offers launched 3 BHK + 3T apartments in three towers across 11 acres in Hoskote, with prices from ₹1.84 Cr* onwards.",
        url: URL,
        image: IMAGE,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Off Madras Road, Hoskote",
          addressLocality: "Hoskote",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: "18400000",
          highPrice: "22200000",
          offerCount: "3",
          availability: "https://schema.org/InStock",
          url: URL,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the starting price of Assetz Naru and Nami?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Launched 3 BHK + 3T apartment prices start at ₹1.84 Cr* onwards for the 1,735 sq. ft. option.",
            },
          },
          {
            "@type": "Question",
            name: "What are the listed 3 BHK + 3T apartment prices?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The supplied price ranges are ₹1.84–2.02 Cr* for 1,735 sq. ft., ₹2.02–2.20 Cr* for 1,926 sq. ft., and ₹2.04–2.22 Cr* for 1,945 sq. ft., all onwards.",
            },
          },
          {
            "@type": "Question",
            name: "How do I confirm the final apartment price?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Request the current unit-wise cost sheet from the developer, including applicable charges, taxes, and payment terms.",
            },
          },
          {
            "@type": "Question",
            name: "What charges are added to the Assetz Naru and Nami apartment price?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Buyers should request a detailed cost sheet covering GST, registration and stamp duty, parking charges, maintenance deposits, and other applicable charges.",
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
      <PricePage />
      <BlogSection/>
    </>
  );
}
