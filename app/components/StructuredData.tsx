import Script from "next/script";

const siteUrl = "https://flyamor-travel-solutions.vercel.app";

const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "TravelAgency"],
      "@id": siteUrl + "/#organization",
      "name": "Flyamor Travel Solutions",
      "url": siteUrl,
      "logo": {
        "@type": "ImageObject",
        "url": siteUrl + "/flyamor-logo.webp"
      },
      "description": "Travel planning, holiday inspiration and independent visa-process information and application-preparation guidance for travellers.",
      "telephone": "+91 96934 45362",
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 96934 45362",
        "contactType": "travel enquiries",
        "availableLanguage": ["English"]
      }
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      "url": siteUrl,
      "name": "Flyamor Travel Solutions",
      "publisher": { "@id": siteUrl + "/#organization" },
      "inLanguage": "en-IN"
    }
  ]
};

const homepageFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": siteUrl + "/#faq",
  "url": siteUrl + "/#faqs",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can Flyamor help me understand the visa application process?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Flyamor provides general guidance on the application process, common document requirements and relevant official resources. Requirements depend on destination, nationality and purpose of travel."
      }
    },
    {
      "@type": "Question",
      "name": "Which documents may I need for a visa application?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Requirements vary by country and visa category. Common examples include a valid passport, application form, photographs, travel itinerary, accommodation details, financial evidence and supporting documents. Check the latest checklist from the destination country's official immigration authority or embassy."
      }
    },
    {
      "@type": "Question",
      "name": "Does Flyamor guarantee visa approval?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Visa decisions are made solely by the relevant embassy, consulate or immigration authority. Flyamor can offer preparation guidance but cannot guarantee approval, processing time or entry into a country."
      }
    },
    {
      "@type": "Question",
      "name": "How early should I start preparing for international travel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start as early as practical. Check passport validity, visa or electronic travel authorisation requirements, appointment availability and document preparation timelines well before booking non-refundable travel. Official processing times can change."
      }
    },
    {
      "@type": "Question",
      "name": "Can Flyamor help with flights, hotels and itinerary planning too?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can enquire about flight options, accommodation and trip planning alongside destination research. Availability, final prices and booking conditions are confirmed separately before any reservation is made."
      }
    },
    {
      "@type": "Question",
      "name": "How can I get a quote or discuss my travel plans?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit the Contact page and share your destination, approximate dates, number of travellers and the support you need. The team can review your enquiry and explain the next steps. An enquiry is not a confirmed booking."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I find reliable travel and visa information?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit the Flyamor Travel Hub for preparation resources, and verify visa, entry and transit rules with the official government or immigration website for your destination before travelling."
      }
    }
  ]
};

function JsonLd({ id, data }: { id: string; data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <Script id={id} type="application/ld+json" strategy="beforeInteractive">{json}</Script>;
}

export default function StructuredData() {
  return <JsonLd id="flyamor-site-structured-data" data={siteGraph} />;
}

export function HomeFaqStructuredData() {
  return <JsonLd id="flyamor-home-faq-structured-data" data={homepageFaq} />;
}
