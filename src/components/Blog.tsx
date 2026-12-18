"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

/* ================= BLOG DATA ================= */
const blogs = [
  {
    slug: "best-roofing-services-linden-nj",
    title: "Best Roofing Services in Linden, NJ: A Homeowner's Guide",
    description:
      "Discover roofing services in Linden, NJ, including roof repair, replacement, roofing materials, maintenance, and choosing a reliable contractor.",
    image: "/blog/best-roofing-services-linden-nj.webp",
    lastUpdated: "18th December 2026",
  },
  {
    slug: "gutter-installation-linden-nj",
    title: "Gutter Installation in Linden, NJ and Surrounding Communities",
    description:
      "Learn how professional gutter installation protects Linden homes, supports drainage, and prevents moisture-related property damage.",
    image: "/blog/gutter-installation-linden-nj-blog.webp",
    lastUpdated: "30th November 2026",
  },
  {
    slug: "choose-roofing-contractor-union-county-nj",
    title: "How to Choose a Roofing Contractor in Union County, NJ",
    description:
      "Learn how to choose a roofing contractor in Union County, NJ. Compare credentials, insurance, warranties, estimates, and local roofing expertise.",
    image: "/blog/roofing-contractor-union-county-nj.webp",
    lastUpdated: "2nd November 2026",
  },
  {
    slug: "emergency-roof-leak-repair-nj-heavy-rain",
    title: "What to Do When Your Roof Starts Leaking During Heavy Rain",
    description:
      "Discover what to do when your roof leaks during heavy rain, how to minimize water damage, and when to call a New Jersey roofing professional.",
    image: "/blog/emergency-roof-leak-repair-nj.webp",
    lastUpdated: "26th October 2026",
  },
  {
    slug: "vinyl-vs-fiber-cement-siding-linden-nj",
    title: "Vinyl vs. Fiber Cement Siding in Linden, NJ: Which Is Better for Your Home?",
    description:
      "Compare vinyl siding in Linden, NJ with fiber cement siding. Explore costs, durability, maintenance, and the best siding for New Jersey homes.",
    image: "/blog/vinyl-vs-fiber-cement-siding-linden-nj.webp",
    lastUpdated: "5th October 2026",
  },
  {
    slug: "how-to-find-reliable-roofing-contractor-linden-nj",
    title: "How to Find a Reliable Roofing Contractor in Linden, NJ",
    description:
      "Learn how to find a reliable roofing contractor in Linden, NJ. Compare roofers, verify credentials, spot red flags, and get a professional estimate.",
    image: "/blog/how-to-find-reliable-roofing-contractor-linden-nj.webp",
    lastUpdated: "9th September 2026",
  },
  {
    slug: "best-gutter-installation-company-linden-nj",
    title: "What's the Best Gutter Installation Company in Linden, NJ?",
    description:
      "Learn how seamless gutters, proper drainage, installation quality, and local exterior expertise help protect Linden, NJ properties.",
    image: "/blog/gutter-installation-linden-nj.webp",
    lastUpdated: "2nd September 2026",
  },
  {
    slug: "best-siding-installation-linden-nj",
    title: "Best Siding Installation in Linden, NJ: Improve Your Home's Protection & Curb Appeal",
    description:
      "Learn everything about siding installation in Linden, NJ, including siding materials, signs you need replacement, installation steps, curb appeal benefits, weather protection, and how to choose the right siding contractor.",
    image: "/blog/siding-installation-linden-nj.webp",
    lastUpdated: "25th August 2026",
  },
  {
    slug: "roofing-services-linden-nj-guide-2026",
    title: "Roofing Services Linden NJ: Roof Repair & Replacement Guide 2026",
    description:
      "Explore roofing services in Linden NJ, including roof repair, roof replacement, inspections, maintenance, and hiring the best roofing contractor.",
    image: "/blog/roofing-services-linden-nj-guide-2026.webp",
    lastUpdated: "17th August 2026",
  },
  {
    slug: "durable-rain-gutter-systems-linden-nj-2026",
    title: "The Complete 2026 Guide to Durable Rain Gutter Systems and Exterior Water Management in Linden, NJ",
    description:
      "Durable rain gutter systems protect foundations, reduce basement flooding, prevent moisture damage, and improve long-term exterior water management....",
    image: "/blog/durable-rain-gutter-systems-linden-nj-2026.webp",
    lastUpdated: "6th August 2026",
  },
  {
    slug: "gutter-installation-union-county-guide",
    title: "Gutter Installation in Union County: A Homeowner's Guide",
    description:
      "Gutter installation in Union County is essential for protecting homes from water damage, foundation issues, and roof deterioration....",
    image: "/blog/blog-3.webp",
    lastUpdated: "3rd July 2026",
  },
  {
    slug: "urgent-roofing-contractor-linden-nj-emergency-roof-repair-guide",
    title: "Urgent Roofing Contractor in Linden, NJ: Complete Guide to Emergency Roof Repair",
    description:
      "When a roof emergency happens, fast action can prevent expensive structural damage. Learn how emergency roof repair works, costs, and why hiring a professional urgent roofing contractor in Linden, NJ matters....",
    image: "/blog/urgent-roofing-contractor-linden-nj.webp",
    lastUpdated: "31st July 2026",
  },
  {
    slug: "best-roofing-contractor-linden-nj",
    title: "How to Choose the Best Roofing Contractor in Linden, NJ",
    description:
      "Choosing the best roofing contractor in Linden, NJ comes down to verifying licensing, checking local experience, comparing estimates, and reviewing past work....",
    image: "/blog/blog-1.webp",
    lastUpdated: "1st May 2026",
  },
  {
    slug: "top-signs-you-need-new-siding-in-linden-nj-homes",
    title: "Top Signs You Need NewSiding in Linden, NJ Homes",
    description:
      "If your home's exterior looks worn, feels soft to the touch, or your heating and cooling bills have crept up without explanation, your siding.....",
    image: "/blog/blog-2.webp",
    lastUpdated: "24th April 2026",
  },
];

/* ================= TYPES ================= */
type BlogType = {
  slug: string;
  title: string;
  description: string;
  image: string;
  lastUpdated?: string;
};

export default function Blog() {
  const router = useRouter();

  return (
    <section
      className="mx-2 md:m-0 shadow-xl bg-[#f9f9f9] py-14 px-4 sm:px-6"
      aria-labelledby="blog-section-title"
    >
      <div className="max-w-7xl mx-auto font-inter">
        {/* ================= HEADER ================= */}
        <header className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-6 h-px bg-[#e63a27]" />

            <span className="text-sm font-bold text-[#e63a27] uppercase tracking-widest">
              Roofing News & Updates
            </span>

            <div className="w-6 h-px bg-[#e63a27]" />
          </div>

          <h2
            id="blog-section-title"
            className="text-4xl lg:text-5xl font-bold text-[#003269] leading-tight max-w-5xl mx-auto"
          >
            Roofing, Siding & Gutter Tips for Linden, NJ Homeowners
          </h2>
        </header>

        {/* ================= BLOG GRID ================= */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog: BlogType, index: number) => (
            <div
              key={`${blog.slug}-${index}`}
              onClick={() => router.push(`/blog/${blog.slug}`)}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer group"
            >
              {/* IMAGE */}
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col grow">
                <h3 className="text-xl text-[#3b2a1f] font-semibold line-clamp-2 group-hover:underline">
                  {blog.title}
                </h3>

                {blog.lastUpdated && (
                  <p className="mt-2 text-xs text-[#8b5428] font-medium">
                    Last updated: {blog.lastUpdated}
                  </p>
                )}

                <p className="mt-4 text-sm text-[#876C61] line-clamp-3 grow leading-relaxed">
                  {blog.description}
                </p>

                <span className="mt-5 inline-block text-sm text-[#8b5428] font-semibold group-hover:underline">
                  Read More →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
