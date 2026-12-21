import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book an Appointment | AG Restorations",
  description:
    "Schedule a roofing, siding, or gutter consultation with AG Restorations in Linden and Union County, NJ.",
  alternates: {
    canonical: "https://www.agrestorations.com/book-appointment",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Book an Appointment | AG Restorations",
    description:
      "Schedule a roofing, siding, or gutter consultation with AG Restorations.",
    url: "https://www.agrestorations.com/book-appointment",
    siteName: "AG Restorations",
  },
};

export default function BookAppointmentLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
