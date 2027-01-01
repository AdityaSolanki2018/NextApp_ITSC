import { FiPhoneCall } from "react-icons/fi";
import Container from "@/components/Container";
import ContactCards from "./ContactCards";
import ContactMap from "./ContactMap";

export default function ContactDetails() {
  return (
    <div className="relative my-12 md:my-16 mx-5 sm:mx-8 lg:mx-20 z-20">
      <FiPhoneCall className="absolute -right-5 md:right-36 -rotate-12 size-32 md:size-48 text-deepTeal/20 dark:text-solarYellow/30 -top-10 md:-top-12" />
      <Container
        title="Contact Us"
        h1="Let’s Power Your Future Together."
        h2="Have questions? Want to start your IT journey? We’re here to help."
        textAllign="text-center max-w-3xl mx-auto"
      />
      <ContactCards />
      <ContactMap />
    </div>
  );
}
