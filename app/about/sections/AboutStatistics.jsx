"use client";

import Image from "next/image";
import Container from "@/components/Container";
import { useInView } from "react-intersection-observer";

export default function AboutStatistics() {
  return (
    <section className="my-8 relative flex flex-col gap-6 lg:items-end lg:flex-row items-center px-5 sm:px-8 lg:px-16  py-8 md:py-16 ">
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

      <div className="min-w-0 w-full lg:max-w-[700px] space-y-6">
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
      <div className="min-w-0 w-full flex flex-col lg:mt-28 mt-6 gap-4">
        <div>
          <h3 className="md:h2Text  md:mb-3 mb-1 text-lg">
            Projects Completed
          </h3>
          <div className="flex min-w-0 gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="100%"
              duration={1}
              delay={0.2}
              bgColor="bg-blue"
            />
            <span>1500+</span>
          </div>
        </div>
        <div>
          <h3 className="md:h2Text  md:mb-3 mb-1 text-lg">Happy Customers</h3>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="100%"
              duration={1}
              delay={0.2}
              bgColor="bg-red-500"
            />

            <span>1500+</span>
          </div>
        </div>
        <div>
          <h3 className="md:h2Text  md:mb-3 mb-1 text-lg">
            Security solutions provided
          </h3>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="40%"
              duration={1.5}
              delay={0.3}
              bgColor="bg-green"
            />

            <span>600+</span>
          </div>
        </div>
        <div>
          <h3 className="md:h2Text  md:mb-3 mb-1 text-lg">Businesses digitalized</h3>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="20%"
              duration={1}
              delay={0.2}
              // bgColor="bg-red-500"
            />
            <span>250+</span>
          </div>
        </div>
        <div>
          <h3 className="md:h2Text  md:mb-3 mb-1 text-lg">
            Facilities Secured with CCTV
          </h3>
          <div className="flex gap-4 items-center text-lg font-semibold">
            <AnimatedDiv
              width="60s%"
              duration={1}
              delay={0.2}
              bgColor="bg-darkBlue"
            />
            <span>750+</span>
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
  const [ref, inView] = useInView({ threshold: 0.5, triggerOnce: true });
  return (
    <div ref={ref} className="min-w-0 flex-1 w-full relative h-4 md:h-9 rounded-sm bg-text/5 overflow-hidden">
      <div
        aria-hidden="true"
        className={`absolute left-0 h-full ${bgColor} motion-safe:transition-[width] motion-safe:ease-out`}
        style={{ width: inView ? width : "0%", transitionDuration: `${duration}s`, transitionDelay: `${delay}s` }}
      />
    </div>
  );
};
