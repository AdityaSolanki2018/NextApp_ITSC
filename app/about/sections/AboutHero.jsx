"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <>
      <div className="absolute inset-0 z-0">
        <Image
          src={"/images/Herobg1.png"}
          width={1920}
          height={1080}
          alt="Hero Background"
          className="w-full h-[380px] md:min-h-[550px] object-cover opacity-100 dark:opacity-70"
        />
      </div>

      {/* Page Heading */}
      <div className="relative flex flex-col pt-32 md:pt-56 justify-center items-center gap-4 md:gap-8 z-20">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="h1Text md:h1TextLg text-solarYellow"
        >
          About Us
        </motion.h1>
        <div className="flex divide-x-4 divide-solarYellow *:px-3 md:h2TextLg h2Text">
          <Link
            href="/"
            className="text-gray-600 dark:text-gray-300 hover:text-solarYellow transition"
          >
            Home
          </Link>
          <span className="text-solarYellow">About Us</span>
        </div>
      </div>
    </>
  );
}
