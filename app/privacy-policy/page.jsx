import BlogSection from "@/components/BlogsSection";
import PrivacyPolicyPage from "./PrivacyPolicyPage";

const TITLE = "Assetz Naru and Nami Privacy Policy | Your Data & Safety";
const DESCRIPTION =
  "Privacy Policy for Assetz Naru and Nami. See how we collect, use, share, and protect your details when you enquire about this project.";
const URL = "https://www.assetznarunami.co/privacy-policy";

export const metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  keywords: [
    "Assetz Naru and Nami privacy policy",
    "website privacy policy",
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
            name: "Privacy Policy",
            item: URL,
          },
        ],
      },
      {
        "@type": "WebPage",
        name: "Privacy Policy",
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
      <PrivacyPolicyPage />
    </>
  );
}
