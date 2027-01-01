import ContactHero from "./sections/ContactHero";
import ContactDetails from "./sections/ContactDetails";
import QuerySec from "@/components/sections/QuerySec";

export default function Contact() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-900">
      <ContactHero />
      <ContactDetails />
      <QuerySec />
    </div>
  );
}
