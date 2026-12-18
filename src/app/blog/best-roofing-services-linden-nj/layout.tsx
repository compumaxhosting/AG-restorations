import type { Metadata } from "next";

const title = "Best Roofing Services in Linden, NJ: A Homeowner's Guide";
const description =
  "Discover the best roofing services in Linden, NJ. Learn about roof repair, replacement, roofing materials, maintenance, and choosing a reliable contractor.";
const url =
  "https://www.agrestorations.com/blog/best-roofing-services-linden-nj";
const image = "https://www.agrestorations.com/blog/best-roofing-services-linden-nj.webp";

const faqs = [
  {
    question: "How do I find the best roofing contractor in Linden, NJ?",
    answer:
      "Look for a contractor with relevant roofing experience, appropriate insurance, verifiable credentials, clear written estimates, and positive customer feedback. Ask about materials, installation methods, warranties, project timelines, and cleanup procedures before signing an agreement.",
  },
  {
    question: "How much do roofing services cost in Linden, NJ?",
    answer:
      "Roofing costs depend on roof size, pitch, accessibility, material selection, existing damage, labor, and project complexity. Roof replacement generally costs more than localized repairs. Request a detailed inspection and written estimate to understand the expected project expenses.",
  },
  {
    question: "How do I know if my roof needs replacement?",
    answer:
      "Recurring leaks, widespread shingle deterioration, extensive storm damage, and persistent roofing problems may indicate that replacement is necessary. An inspection is important because some issues can be resolved through targeted repairs.",
  },
  {
    question: "How long does a residential roof last?",
    answer:
      "Roof lifespan depends on the roofing material, installation quality, ventilation, maintenance, and environmental exposure. Asphalt shingles commonly last around 20–30 years, although actual performance varies by product and conditions.",
  },
  {
    question: "Can storm damage be repaired without replacing the entire roof?",
    answer:
      "Localized storm damage may be repairable when the surrounding roofing materials and underlying structure remain in good condition. Widespread damage or recurring leaks may require a more comprehensive solution.",
  },
  {
    question: "Are professional roof inspections necessary?",
    answer:
      "Professional inspections can help identify damaged shingles, deteriorated flashing, drainage concerns, and other developing issues. Inspections are particularly useful after severe weather or when homeowners notice signs of water intrusion.",
  },
  {
    question:
      "Do roofing contractors also provide gutter and siding services?",
    answer:
      "Some exterior improvement contractors offer roofing, siding, and gutter services. Coordinating these services can help homeowners address multiple exterior protection concerns through one provider. Review the contractor's specific service offerings before scheduling work.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Best Roofing Services in Linden NJ",
    "Roofing Contractor Linden NJ",
    "Roof Repair Linden NJ",
    "Roof Replacement Linden NJ",
    "Residential Roofing Linden NJ",
    "Commercial Roofing Linden NJ",
    "Roofing Installation Linden NJ",
    "Local Roofers Linden NJ",
  ],
  authors: [{ name: "AG Restorations" }],
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    title,
    description:
      "Discover roofing services in Linden, NJ. Explore roof repair, replacement, roofing materials, maintenance, and professional roofing solutions.",
    url,
    siteName: "AG Restorations",
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: "Professional roofing services and residential roof installation in Linden, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Discover roofing services in Linden, NJ, including roof repair, replacement, materials, and maintenance tips for homeowners.",
    images: [image],
  },
  referrer: "strict-origin-when-cross-origin",
};

export default function BestRoofingServicesLindenLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: title,
        description,
        url,
        image,
        author: {
          "@type": "Organization",
          name: "AG Restorations",
          url: "https://www.agrestorations.com/",
        },
        publisher: {
          "@type": "Organization",
          name: "AG Restorations",
          url: "https://www.agrestorations.com/",
        },
        inLanguage: "en-US",
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.agrestorations.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://www.agrestorations.com/blog",
          },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
