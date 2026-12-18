import ContactPage from "./ContactPage";

const TITLE = "Contact Assetz Naru and Nami | Enquiry and Site Visit";
const DESCRIPTION =
  "Contact Assetz Naru and Nami for project details, launched apartment prices, floor plans, availability, brochures, and site visits.";
const URL = "https://www.assetznarunami.co/contact";

export const metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: [
    "contact Assetz Naru and Nami",
    "Assetz Naru and Nami enquiry",
    "Assetz Naru and Nami site visit",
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
            name: "Contact",
            item: URL,
          },
        ],
      },
      {
        "@type": "ContactPage",
        name: "Contact Assetz Naru and Nami",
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
      <ContactPage />
    </>
  );
}
