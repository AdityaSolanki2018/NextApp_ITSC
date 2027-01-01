import HomeHero from "./home/sections/HomeHero";
import HomeAbout from "./home/sections/HomeAbout";
import PartnerHeading from "./home/sections/PartnerHeading";
import PdfDownload from "@/components/pdfDownload";
import CustomCarousel from "@/components/ui/CustomCarousel";
import WorkFlow from "@/components/sections/WorkFlow";
import ServicesSec from "@/components/sections/ServicesSec";
import Testimonials from "@/components/sections/Testimonials";
import QuerySec from "@/components/sections/QuerySec";
import JsonLd from "@/components/JsonLd";
import { localBusiness, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "CCTV Installation & IT Solutions in Faridabad | ITSC",
  description: "IT Solutions & Consultancy offers CCTV installation, networking, IT infrastructure, server maintenance and laptop rentals in Faridabad and Delhi NCR.",
});

export default function Home() {
  return (
    <main id="main-content" className="py-2 relative overflow-hidden z-0 dark:bg-gray-900">
      <JsonLd data={{ "@context": "https://schema.org", ...localBusiness }} />
      <HomeHero />
      <HomeAbout />
      <div className=" *:my-12 *:px-4 sm:*:px-6 lg:*:px-12">
        <PartnerHeading />
        <CustomCarousel />
        <PdfDownload />
        <ServicesSec />
        <WorkFlow />
        <Testimonials />
      </div>
      <QuerySec />
    </main>
  );
}
