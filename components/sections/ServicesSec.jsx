import React from "react";
import Container from "@/components/Container";
import Image from "next/image";
import { servicePages } from "@/constants/servicePages";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

const ServicesSec = () => {

  return (
    <div
      id="Services"
      className="relative scroll-mt-20 py-16 md:py-24 bg-gradient-to-br from-[#087da3] to-darkBlue dark:from-gray-900 dark:to-gray-800 text-white"
    >
      <Container
        onDark
        textAllign={"text-center max-w-4xl mx-auto"}
        title={"Our Services"}
        h1={"IT services in Delhi NCR"}
        h2={
          "CCTV, networking, IT infrastructure, access control, IP telephony, server maintenance and computer rentals."
        }
      />

      <div className="grid gap-8 px-6 mt-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:px-16">
        {servicePages.filter(service => service.image).map((service) => (
          <Card service={service} key={service.slug} />
        ))}
      </div>
      <div className="mt-10 text-center text-white"><Link href="/solar-panel-installation-faridabad" className="underline">Looking for solar panel installation? Explore solar enquiries.</Link></div>

      {/* Decorative Image */}
      {/* <Image
        src={"/images/decor.png"}
       width={400}
        height={300}
        alt="illus"
        className="absolute hidden md:block -right-12 -bottom-14 w-[400px] h-[300px] opacity-90  pointer-events-none hover:scale-110 transition-transform duration-500 ease-in-out"
      />  */}
    </div>
  );
};

export default ServicesSec;

const Card = ({ service }) => {
  return (
    <article
      className="min-w-0 bg-white dark:bg-gray-900 shadow-lg rounded-xl overflow-hidden flex flex-col justify-between hover:scale-[1.03] transition-transform duration-300"
    >
      <div className="relative w-full h-48 md:h-56 overflow-hidden group">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 42vw, 90vw"
          className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
        />
      </div>

      {/* <div className="relative w-full h-48 md:h-56 overflow-hidden">
       <Image
          src={service.src}
           alt={service.name}
          fill
          className="object-cover object-center"
        />
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 via-transparent to-transparent px-4 py-2">
          <h3 className="text-lg md:text-xl font-bold text-white drop-shadow-sm">
            {service.name}
          </h3>
        </div>
      </div> */}

      <div className="p-4 min-w-0 flex flex-1 flex-col gap-3 break-words">
        <h3 className="text-xl font-bold text-darkBlue dark:text-white">{service.name}</h3>
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
          {service.desc}
        </p>

        <Link href={`/${service.slug}`} prefetch={false} aria-label={`Learn more about ${service.name}`} className="mt-auto text-darkBlue dark:text-solarYellow font-semibold">Learn more about {service.name} <FaArrowRightLong className="inline-flex ml-2 size-5" /></Link>
      </div>
    </article>
  );
};
