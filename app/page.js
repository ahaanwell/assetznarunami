import AmenitiesSection from "@/components/AmenitiesSection";
import AssetzPropertyGroup from "@/components/AssetzPropertyGroup";
import BlogSection from "@/components/BlogsSection";
import FaqSection from "@/components/FaqSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MasterPlanSection from "@/components/MasterPlanSection";
import PriceListSection from "@/components/PriceListSection";
import ProjectHighlights from "@/components/ProjectHighlights";
import TopAssetzProjects from "@/components/TopAssetzProjects";
import TopHospitals from "@/components/TopHospitals";
import TopSchools from "@/components/TopSchools";
import TopShoppingMalls from "@/components/TopShoppingMalls";
const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ApartmentComplex",
      name: "Assetz Naru and Nami",
      description:
        "Assetz Naru and Nami Codename Sublime is a launched apartment community off Madras Road in Hoskote, Bangalore, across 11 acres with three towers and 3 BHK + 3T homes.",
      url: "https://www.assetznarunami.co/",
      image:
        "https://www.assetznarunami.co/images/banners/assetznarunami.webp",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Off Madras Road, Hoskote",
        addressLocality: "Hoskote",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Swimming Pool",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Outdoor Fitness Area",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "32,071 sq. ft. Clubhouse",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Children Play Area",
          value: true,
        },
      ],
      offers: {
        "@type": "Offer",
        price: "18400000",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: "https://www.assetznarunami.co/",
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
          name: "What is the starting price of Assetz Naru and Nami apartments?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Launched 3 BHK + 3T apartments start at ₹1.84 Cr* for 1,735 sq. ft.",
          },
        },
        {
          "@type": "Question",
          name: "What apartment types are available in Assetz Naru and Nami?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed unit types are 3 BHK + 3T apartments in 1,735, 1,926, and 1,945 sq. ft. sizes.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
    />
    <HeroSection/>
    <ProjectHighlights/>
    <PriceListSection/>
    <FloorPlanSection/>
    <MasterPlanSection/>
    <AmenitiesSection/>
    <GallerySection/>
    <LocationSection/>
    <AssetzPropertyGroup/>
    <TopSchools/>
    <TopHospitals/>
    <TopShoppingMalls/>
    <TopAssetzProjects/>
    <FaqSection/>
    <BlogSection/>
    </>
  );
}
