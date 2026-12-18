import BlogSection from "@/components/BlogsSection";
import DisclaimerPage from "./DisclaimerPage";

const TITLE = "Assetz Naru and Nami Disclaimer";
const DESCRIPTION =
  "Disclaimer for Assetz Naru and Nami information, project details, prices, images, availability, RERA information, and website representations.";
const URL = "https://www.assetznarunami.co/disclaimer";

export const metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: [
    "Assetz Naru and Nami disclaimer",
    "website disclaimer",
  ],
  alternates: {
    canonical: URL,
  },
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
            name: "Disclaimer",
            item: URL,
          },
        ],
      },
      {
        "@type": "WebPage",
        name: "Disclaimer",
        description: DESCRIPTION,
        url: URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <DisclaimerPage />
    </>
  );
}
