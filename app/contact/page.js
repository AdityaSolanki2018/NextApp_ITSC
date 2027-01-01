import ContactHero from "./sections/ContactHero";
import ContactDetails from "./sections/ContactDetails";
import QuerySec from "@/components/sections/QuerySec";
import JsonLd from "@/components/JsonLd";
import { localBusiness, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact ITSC | IT Solutions & Consultancy Faridabad",
  description: "Contact IT Solutions & Consultancy in Green Field Colony, Faridabad for CCTV, networking, server maintenance, IT infrastructure and computer rental enquiries.",
});

export default function Contact() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-900">
      <JsonLd data={{ "@context": "https://schema.org", ...localBusiness }} />
      <ContactHero />
      <ContactDetails />
      <QuerySec />
    </div>
  );
}
