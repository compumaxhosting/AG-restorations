"use client";

import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import Link from "next/link";

export default function RoofingServiceContent() {
  return (
    <section className="w-full bg-[#f3f3f3] py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* 🔥 TOP SECTION (HALF IMAGE + HALF CONTENT SAME HEIGHT) */}
        <div className="grid lg:grid-cols-2 gap-12 items-stretch mb-12">
          {/* IMAGE */}
          <div className="w-full h-full">
            <div className="relative w-full h-full min-h-100 overflow-hidden rounded-lg">
              <Image
                src="/Roofing-Services-in-Linden,-NJ.webp"
                alt="Roofing services in Linden, NJ"
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                quality={70}
                className="object-contain bg-[#f3f3f3]"
              />
            </div>
          </div>

          {/* INTRO CONTENT */}
          <div className="flex flex-col justify-center">
            {/* Small Heading */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-red-500"></div>
              <span className="text-sm font-semibold text-red-500 uppercase tracking-wide">
                Roofing Services Linden, NJ
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-4xl lg:text-5xl font-bold text-[#1b2a41] leading-tight mb-6">
              Expert Roofing Services in Linden, NJ: Protect Your Home or
              Business
            </h1>

            {/* Intro */}
            <p className="text-gray-600 leading-relaxed mb-4">
              Your roof is the only thing standing between your property and New
              Jersey’s heavy snow, summer heat, and coastal storms. When
              you&apos;re searching for roofers near Linden, NJ, you need more
              than a quick fix—you need a licensed residential roofing
              contractor who understands local building codes and the specific
              demands of our climate.
            </p>

            <p className="text-gray-600 leading-relaxed">
              At{" "}
              <Link href="/" className="text-inherit no-underline">
                AG Restorations
              </Link>{" "}
              we’ve earned our reputation as one of the best roofing companies
              in Linden, NJ.
            </p>
          </div>
        </div>

        {/* 🔥 REST CONTENT (FULL WIDTH SAME AS BEFORE) */}
        <div className="max-w-4xl mx-auto">
          <p className="text-gray-600 leading-relaxed mb-8">
            By focusing on transparency and quality. Whether you are dealing
            with a minor leak or need a complete roof replacement in Linden, NJ,
            we bring the expertise and professional tools to get the job done
            right the first time.
          </p>

          {/* Services */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-[#1b2a41] mb-6">
              Comprehensive Roofing Solutions for Union County
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-700">
                <FiCheck className="text-red-500 mt-1" />
                <p>
                  <strong>Residential & Commercial Roof Installation:</strong>{" "}
                  Tailored systems for family homes and local businesses.
                </p>
              </div>

              <div className="flex items-start gap-3 text-gray-700">
                <FiCheck className="text-red-500 mt-1" />
                <p>
                  <strong>Emergency Roof Leak Repair in Linden, NJ:</strong>{" "}
                  Fast response times to prevent interior water damage.
                </p>
              </div>

              <div className="flex items-start gap-3 text-gray-700">
                <FiCheck className="text-red-500 mt-1" />
                <p>
                  <strong>Flat Roof Repair and Maintenance:</strong> Specialized
                  care for commercial buildings and modern residential
                  additions.
                </p>
              </div>

              <div className="flex items-start gap-3 text-gray-700">
                <FiCheck className="text-red-500 mt-1" />
                <p>
                  <strong>Affordable Roof Repair Services:</strong> High-quality
                  craftsmanship that fits your budget without cutting corners.
                </p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-[#1b2a41] mb-4">
              Roofing Services in Linden, NJ: Direct Answer Summary
            </h2>

            <p className="text-gray-600 leading-relaxed">
              <Link href="/" className="text-inherit no-underline">
                AG Restorations
              </Link>{" "}
              provides professional roofing services in Linden, NJ, specializing
              in roof replacement, emergency leak repair, and flat roof
              maintenance. Serving residential and commercial clients across
              Union County, we ensure long-lasting protection and structural
              integrity. Get expert care from a licensed Linden roofing
              contractor today.
            </p>
          </div>

          {/* Service Areas */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-[#1b2a41] mb-4">
              Roofing Services in Union County, NJ and Surrounding Communities
            </h2>

            <p className="text-gray-600 leading-relaxed">
              AG Restorations proudly provides reliable, professional roofing
              services throughout Union County, New Jersey, and nearby
              communities. From roof repair to complete roof replacement in
              Linden, NJ, our roofing contractors deliver dependable solutions
              for residential and commercial properties.
            </p>

            <h3 className="text-lg font-bold text-[#1b2a41] mt-5 mb-3">
              Union County Service Areas
            </h3>

            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-gray-600 list-disc pl-5">
              <li>Elizabeth, NJ</li>
              <li>Union, NJ</li>
              <li>Westfield, NJ</li>
              <li>Plainfield, NJ</li>
              <li>Summit, NJ</li>
              <li>Cranford, NJ</li>
              <li>Linden, NJ</li>
              <li>Rahway, NJ</li>
              <li>Roselle, NJ</li>
              <li>Roselle Park, NJ</li>
              <li>Hillside, NJ</li>
              <li>Springfield, NJ</li>
              <li>Kenilworth, NJ</li>
              <li>Garwood, NJ</li>
              <li>Fanwood, NJ</li>
              <li>Scotch Plains, NJ</li>
              <li>Clark, NJ</li>
              <li>Mountainside, NJ</li>
              <li>Berkeley Heights, NJ</li>
              <li>New Providence, NJ</li>
            </ul>

            <p className="text-gray-600 leading-relaxed mt-5">
              Whether you&apos;re located in Union County or a neighboring New
              Jersey community, AG Restorations is committed to providing
              dependable roofing services, lasting workmanship, and quality
              results for your roof repair or roof replacement project.
            </p>
          </div>

          {/* FAQ */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-[#1b2a41] mb-6">
              Local Roofing FAQ: What You Need to Know
            </h2>

            <div className="space-y-5 text-gray-600">
              <p>
                <strong>
                  How do I know if I need a roof repair or a full replacement?
                </strong>
                <br />
                Most roofing contractors will look for missing shingles, granule
                loss, or persistent leaks.
              </p>

              <p>
                <strong>
                  Do you offer emergency services for storm damage?
                </strong>
                <br />
                Yes, we prioritize emergency roof leak repair.
              </p>

              <p>
                <strong>
                  Is AG Restorations a licensed and insured roofing company?
                </strong>
                <br />
                Absolutely. We are fully licensed and insured.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-xl font-bold text-[#1b2a41] mb-2">
              Take the Next Step
            </h3>

            <p className="text-gray-600 mb-6">
              Don&apos;t wait for a small leak to become a major headache.
            </p>

            <Link
              href="/contact-us"
              className="inline-block bg-red-500 text-white px-6 py-3 font-semibold hover:bg-red-600 transition"
            >
              Schedule Your Free Roof Inspection Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
