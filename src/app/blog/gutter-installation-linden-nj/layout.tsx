import type { Metadata } from "next";

const url =
  "https://www.agrestorations.com/blog/gutter-installation-linden-nj";
const title = "Gutter Installation in Linden, NJ | AG Restorations";
const description =
  "Need gutter installation in Linden, NJ? AG Restorations offers seamless gutter installation and replacement in Linden and surrounding New Jersey communities.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${url}#blogpost`,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: "Gutter Installation in Linden, NJ and Surrounding Communities",
      description:
        "Learn about professional gutter installation, seamless gutter replacement, and residential gutter services in Linden, NJ, and surrounding New Jersey communities.",
      image:
        "https://www.agrestorations.com/blog/gutter-installation-linden-nj-blog.webp",
      author: {
        "@type": "Organization",
        name: "AG Restorations",
        url: "https://www.agrestorations.com/",
      },
      publisher: {
        "@type": "Organization",
        name: "AG Restorations",
        url: "https://www.agrestorations.com/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.agrestorations.com/logo.avif",
        },
      },
      articleSection: "Gutter Installation",
      keywords: [
        "Gutter Installation in Linden NJ",
        "Seamless Gutter Installation",
        "Gutter Replacement Linden NJ",
        "Gutter Services Union County NJ",
        "Residential Gutter Installation",
        "Gutter Installation New Jersey",
      ],
      inLanguage: "en-US",
      about: [
        { "@type": "Thing", name: "Gutter Installation" },
        { "@type": "Thing", name: "Seamless Gutters" },
        { "@type": "Thing", name: "Gutter Replacement" },
      ],
      contentLocation: {
        "@type": "Place",
        name: "Linden, Union County, New Jersey, USA",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does gutter installation cost in Linden, NJ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gutter installation costs depend on the home's roofline length, gutter material, system size, number of downspouts, accessibility, and installation requirements.",
          },
        },
        {
          "@type": "Question",
          name: "Are seamless gutters better than traditional gutters?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Seamless gutters have fewer joints and potential leak points than traditional sectional gutters. The right choice depends on the home's design, budget, and drainage requirements.",
          },
        },
        {
          "@type": "Question",
          name: "How do I know if I need gutter replacement?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Persistent leaking, rust, cracks, sagging sections, frequent overflow, and gutters pulling away from the roofline are common signs of replacement needs.",
          },
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: title,
      description:
        "Professional gutter installation and seamless gutter replacement in Linden, NJ, and surrounding New Jersey communities.",
      isPartOf: {
        "@type": "WebSite",
        name: "AG Restorations",
        url: "https://www.agrestorations.com/",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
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
          item: "https://www.agrestorations.com/blog/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Gutter Installation in Linden, NJ",
          item: url,
        },
      ],
    },
  ],
};

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "gutter installation Linden NJ",
    "seamless gutter installation Linden NJ",
    "gutter replacement Linden NJ",
    "gutter services Linden NJ",
    "gutter installers near me",
    "gutter installation Union County NJ",
    "residential gutter services",
    "gutter installation Elizabeth NJ",
    "gutter installation Rahway NJ",
  ],
  authors: [{ name: "AG Restorations" }],
  creator: "AG Restorations",
  publisher: "AG Restorations",
  robots: { index: true, follow: true },
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    title,
    description:
      "Protect your home with professional gutter installation and seamless gutter replacement in Linden, NJ, and surrounding New Jersey communities.",
    url,
    siteName: "AG Restorations",
    images: [
      {
        url: "https://www.agrestorations.com/blog/gutter-installation-linden-nj-blog.webp",
        width: 1200,
        height: 630,
        alt: "Professional gutter installation on a residential home in Linden, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Looking for gutter installation in Linden, NJ? Explore seamless gutter installation and replacement services from AG Restorations.",
    images: [
      "https://www.agrestorations.com/blog/gutter-installation-linden-nj-blog.webp",
    ],
  },
  referrer: "strict-origin-when-cross-origin",
  other: { "theme-color": "#ffffff" },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
