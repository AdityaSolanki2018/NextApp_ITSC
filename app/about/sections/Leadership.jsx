"use client";

import Image from "next/image";
import Container from "@/components/Container";
import { FaFacebook } from "react-icons/fa6";
import { motion } from "framer-motion";

export default function Leadership() {
  return (
    <section className="md:-mt-20 flex flex-col items-center bg-blue py-8 md:py-20 px-6 md:px-[50px] lg:px-[150px]">
      <Container
        title={"Leaders"}
        h1={"The People Powering IT Solutions"}
        textAllign={"text-center md:px-36"}
      />
      <div className="flex flex-col md:flex-row items-center justify-center gap-8  md:gap-28 my-16">
        <div className="group flex flex-col justify-center items-center">
          {/* Fixed size container to avoid layout shifting */}
          <div className="relative flex items-center justify-center w-[230px] md:w-[250px] md:h-[250px] h-[230px] border rounded-full border-deepTeal group-hover:bg-deepTeal bg-skyBlue p-1 overflow-hidden">
            {/* Animated Image */}
            <motion.div
              className="rounded-full overflow-hidden"
              initial={{ width: 200, height: 200 }}
              whileHover={{ width: 185, height: 198 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src={"/images/Founder.jpg"}
                width={215}
                height={215}
                alt="user"
                className="rounded-full"
              />
            </motion.div>

            {/* Animated Icon Div */}
            <motion.div
              className="absolute right-2 space-y-7 text-white hidden group-hover:block"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <FaFacebook className="-ml-1 size-6" />
              <FaFacebook className="ml-3 size-6" />
              <FaFacebook className="-ml-1 size-6" />
            </motion.div>
          </div>
          <div className="text-center mt-2">
            <h5 className="font-semibold">Mr. Mahesh Singh Solanki</h5>
            <h6 className="font-thin">Founder</h6>
          </div>
        </div>
      </div>
    </section>
  );
}
