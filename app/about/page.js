import QuerySec from "@/components/sections/QuerySec";
import AboutHero from "./sections/AboutHero";
import CompanyOverview from "./sections/CompanyOverview";
import MissionAndValues from "./sections/MissionAndValues";
import WhyChooseUs from "./sections/WhyChooseUs";
import Leadership from "./sections/Leadership";
import AboutStatistics from "./sections/AboutStatistics";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/about",
  title: "About IT Solutions & Consultancy | ITSC Faridabad",
  description: "Learn about IT Solutions & Consultancy, established in 2015, and our team, mission and experience delivering IT and security solutions in Delhi NCR.",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-900">
      <AboutHero />
      <CompanyOverview />
      <MissionAndValues />
      <WhyChooseUs />
      <Leadership />
      <AboutStatistics />
      <QuerySec />
    </div>
  );
}
