import { Poppins, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import BrochureWrapper from "@/components/BrochureWrapper";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default:
      "Assetz Naru and Nami | Whitefield-Hoskote Road Bangalore | Review | Brochure  | New Launch",
    template: "%s | Assetz Naru and Nami Bangalore",
  },

  description:
    "Assetz Naru and Nami a new launch premium apartment project in Whitefield-Hoskote Road, Bangalore East. Covers 11 acres of land, it offers 3 BHK and 3T apartments over 3 high-rise towers.",

  keywords: [
    "Assetz Naru and Nami",
    "Assetz Naru and Nami",
    "Assetz Naru and Nami Bangalore",
    "Assetz Naru and Nami Hoskote",
    "Assetz Naru and Nami Madras Road",
    "Assetz Naru and Nami price",
    "Assetz Naru and Nami brochure",
    "Assetz Naru and Nami floor plan",
    "Assetz Naru and Nami review",
    "apartments in Hoskote Bangalore",
    "launched apartments Bangalore East",
    "luxury apartments Bangalore",
    "3 BHK apartments Hoskote",
    "3 BHK + 3T apartments Hoskote",
  ],

  metadataBase: new URL("https://www.assetznarunami.co"),

  alternates: {
    canonical: "https://www.assetznarunami.co/",
  },

  openGraph: {
    title:
      "Assetz Naru and Nami | Whitefield-Hoskote Road Bangalore | Review | Brochure  | New Launch",
    description:
      "Assetz Naru and Nami a new launch premium apartment project in Whitefield-Hoskote Road, Bangalore East. Covers 11 acres of land, it offers 3 BHK and 3T apartments over 3 high-rise towers.",
    url: "https://www.assetznarunami.co/",
    siteName: "Assetz Naru and Nami",
    images: [
      {
        url: "https://www.assetznarunami.co/images/banners/assetznarunami.webp",
        width: 1200,
        height: 630,
        alt: "Assetz Naru and Nami apartments in Hoskote, Bangalore",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Assetz Naru and Nami | Whitefield-Hoskote Road Bangalore | Review | Brochure  | New Launch",
    description:
      "Assetz Naru and Nami a new launch premium apartment project in Whitefield-Hoskote Road, Bangalore East. Covers 11 acres of land, it offers 3 BHK and 3T apartments over 3 high-rise towers.",
    images: [
      "https://www.assetznarunami.co/images/banners/assetznarunami.webp",
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  authors: [
    {
      name: "Assetz Naru and Nami",
      url: "https://www.assetznarunami.co/",
    },
  ],

  creator: "Assetz Naru and Nami",
  publisher: "Assetz Naru and Nami",

  category: "Real Estate",

  verification: {
    google: "gTcgRltkKcigE7XAj4WhkVBSH5zDurG7tQh1_19FlOA",
  },
};

export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Assetz Naru and Nami",
        url: "https://www.assetznarunami.co/",
        logo: "https://www.assetznarunami.co/images/logo.webp",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>

      <body
        className={`${poppins.variable} ${robotoMono.variable} antialiased`}
      >
        <Header />
        <BrochureWrapper/>
        {children}
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}