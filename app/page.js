import HomeHero from "./home/sections/HomeHero";
import HomeAbout from "./home/sections/HomeAbout";
import PartnerHeading from "./home/sections/PartnerHeading";
import PdfDownload from "@/components/pdfDownload";
import CustomCarousel from "@/components/ui/CustomCarousel";
import WorkFlow from "@/components/sections/WorkFlow";
import ServicesSec from "@/components/sections/ServicesSec";
import Testimonials from "@/components/sections/Testimonials";
import QuerySec from "@/components/sections/QuerySec";

export default function Home() {
  return (
    <section className="py-2 relative overflow-hidden z-0 dark:bg-gray-900">
      <HomeHero />
      <HomeAbout />
      <div className=" *:my-20 *:px-6 *:lg:px-20">
        <PartnerHeading />
        <CustomCarousel />
        <PdfDownload />
        <ServicesSec />
        <WorkFlow />
        <Testimonials />
      </div>
      <QuerySec />
    </section>
  );
}
