"use client";

import Image from "next/image";
import Container from "@/components/Container";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

export default function AboutStatistics() {
  return (
    <section className="my-8 relative flex flex-col gap-6 md:items-end md:flex-row items-center px-8 md:px-28  py-8 md:py-16 ">
      {/* <Image
        src={"/icons/cctv.svg"}
        width={150}
        height={150}
        alt="panel"
        className="md:block hidden absolute -top-20 right-20"
      /> */}
      <Image
        src={"/icons/cctv.svg"}
        width={150}
        height={150}
        alt="panel"
        className="md:block hidden absolute -top-20 right-0"
      />

      <div className="md:max-w-[700px] space-y-6">
        <Container
          title={"Our Statistics"}
          h1={"Our Impact in Numbers"}
          h2={"Pioneering the future of IT with proven results"}
          textAllign={"text-center md:text-start"}
        />
        <Image
          src={"/icons/computer-and-people.svg"}
          width={450}
          height={400}
          alt="panel"
          className="md:block hidden"
        />
      </div>
      <div className="flex flex-col md:mt-28 mt-6 gap-4">
        <div>
          <h4 className="md:h2Text  md:mb-3 mb-1 text-lg">
            Projects Completed
          </h4>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="100%"
              duration={1}
              delay={0.2}
              bgColor="bg-blue"
            />
            <span>5000+</span>
          </div>
        </div>
        <div>
          <h4 className="md:h2Text  md:mb-3 mb-1 text-lg">Happy Customers</h4>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="80%"
              duration={1}
              delay={0.2}
              bgColor="bg-red-500"
            />

            <span>4000+</span>
          </div>
        </div>
        <div>
          <h4 className="md:h2Text  md:mb-3 mb-1 text-lg">
            Secutity Solutions Provided
          </h4>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="60%"
              duration={1.5}
              delay={0.3}
              bgColor="bg-green"
            />

            <span>3000+</span>
          </div>
        </div>
        <div>
          <h4 className="md:h2Text  md:mb-3 mb-1 text-lg">Businesses Digitalized</h4>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="10%"
              duration={1}
              delay={0.2}
              // bgColor="bg-red-500"
            />
            <span>500+</span>
          </div>
        </div>
        <div>
          <h4 className="md:h2Text  md:mb-3 mb-1 text-lg">
            Facilities Secured with CCTV
          </h4>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="60%"
              duration={1}
              delay={0.2}
              bgColor="bg-darkBlue"
            />
            <span>3000+</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const AnimatedDiv = ({
  width,
  duration = 1.5,
  delay = 0.3,
  bgColor = "bg-deepTeal",
}) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      controls.start({
        width,
        transition: { duration, delay },
      });
    }
  }, [inView, controls, width, duration, delay]);

  return (
    <div className="md:min-w-[400px] w-[250px] relative block h-4 md:h-9 rounded-sm bg-text/5 overflow-hidden">
      <motion.div
        ref={ref}
        className={`absolute left-0 h-full ${bgColor}`}
        initial={{ width: "0%" }}
        animate={controls}
      />
    </div>
  );
};
