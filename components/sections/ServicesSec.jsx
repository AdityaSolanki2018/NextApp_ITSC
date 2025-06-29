"use client";

import React from "react";
import Container from "@/components/Container";
import Image from "next/image";
import { services } from "@/constants/dummy";
import Button from "../Button";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

const ServicesSec = () => {
  const { theme } = useTheme();

  return (
    <div
      id="Services"
      className="relative py-16 md:py-24 bg-gradient-to-br from-blue to-darkBlue dark:from-gray-900 dark:to-gray-800 text-white"
    >
      <Container
        textAllign={"text-center md:px-24 mx-auto"}
        title={"Our Services"}
        h1={"Top-Rated IT Services in Delhi NCR – Sales & Support."}
        h2={
          "From IT Support to Security Systems – We’ve Got Your Tech Needs Covered: Laptops, Servers, Networking, CCTV, EM Locks, Biometric Access, Solar Panels & More."
        }
      />

      <div className="grid gap-8 px-6 mt-12 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:px-16">
        {services.slice(0, 6).map((service) => (
          <Card service={service} key={service.id} />
        ))}
      </div>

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
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-900 shadow-lg rounded-xl overflow-hidden flex flex-col justify-between hover:scale-[1.03] transition-transform duration-300"
    >
      <div className="relative w-full h-48 md:h-56 overflow-hidden group">
        <Image
          src={service.src}
          alt={service.name}
          fill
          className="object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 via-transparent to-transparent px-4 py-2">
          <h3 className="text-xl md:text-xl font-bold text-black bg-white rounded-xl drop-shadow-lg">
            {service.name}
          </h3>
        </div>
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

      <div className="p-4 flex flex-col justify-between gap-3">
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
          {service.desc}
        </p>

        <Button
          variant={"sec"}
          text={"Learn More"}
          icon={
            <FaArrowRightLong className="text-solarYellow inline-flex ml-2 size-5" />
          }
        />
      </div>
    </motion.div>
  );
};
