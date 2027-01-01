import Image from "next/image";
import Container from "@/components/Container";

export default function CompanyOverview() {
  return (
    <section className="relative mx-auto mt-12 mb-16 max-w-6xl px-6 sm:px-10 md:mt-16">
      <Container
        title="About IT Solutions"
        h1={<span>Your <span className="text-[#087399] dark:text-lightBlue">trusted</span> partner in <span className="text-amber-700 dark:text-solarYellow">IT infrastructure and services</span></span>}
        h2="Learn about our journey and how we bring IT solutions to life."
        textAllign="text-center"
      />
      <div className="mt-10 mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          <div className="relative min-h-52 overflow-hidden rounded-lg sm:min-h-72">
            <Image src="/images/rental.png" alt="Laptop and desktop rentals" fill sizes="(min-width: 1024px) 500px, 45vw" className="object-cover" />
          </div>
          <div className="grid min-w-0 grid-rows-2 gap-2 sm:gap-4">
            <div className="relative min-h-24 overflow-hidden rounded-lg">
              <Image src="/images/networking.jpg" alt="Networking equipment" fill sizes="(min-width: 1024px) 500px, 45vw" className="object-cover" />
            </div>
            <div className="relative min-h-24 overflow-hidden rounded-lg">
              <Image src="/images/repair.jpg" alt="IT equipment repair" fill sizes="(min-width: 1024px) 500px, 45vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-2xl rounded-md border-4 border-white bg-[#087399] p-5 text-center text-white shadow-md sm:p-6">
          <p className="text-base leading-relaxed">Founded in 2018, IT Solutions &amp; Consultancy has installed 2000+ CCTV cameras and partnered with various organisations. Trusted by customers for high-quality, genuine products and equipment, excellent support from our expert IT team, and fast and exceptional service.</p>
        </div>
      </div>
    </section>
  );
}
