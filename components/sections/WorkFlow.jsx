import React from "react";
import Container from "@/components/Container";
import { workFlowStep } from "@/constants/dummy";
import Image from "next/image";

const WorkFlow = () => {
  return (
    <div className="py-12 px-4 sm:px-6 md:px-8 lg:px-10">
      <Container
        title="What We Do"
        h1="IT & CCTV deployment workflow"
        h2="From consultation to installation and maintenance, we design IT and security solutions around your site, budget and business needs."
        textAllign="text-center md:px-20 mx-auto"
      />

      {/* Workflow Grid */}
      <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6 sm:gap-8 items-center">
        {/* Left Steps */}
        <div className="min-w-0 flex flex-col gap-6 sm:gap-8"
        >
          {workFlowStep.slice(0, 2).map((step) => (
            <StepCard step={step} key={step.id} />
          ))}
        </div>

        {/* Center Image */}
        <div className="flex items-center justify-center">
          <div className="transition-transform hover:-translate-y-1">
            <Image
              src={"/images/work.png"}
              width={355}
              height={390}
              alt="Workflow"
              sizes="(min-width: 640px) 355px, 80vw" className="object-cover w-full max-w-[355px] h-auto"
            />
          </div>
        </div>

        {/* Right Steps */}
        <div className="min-w-0 flex flex-col gap-6 sm:gap-8"
        >
          {workFlowStep.slice(2).map((step) => (
            <StepCard step={step} key={step.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

const StepCard = ({ step }) => (
  <div className="group transition-transform dark:bg-gray-800 dark:text-gray-300 duration-300 hover:scale-105 hover:shadow-lg hover:shadow-text/50 hover:bg-gradient-to-r hover:from-[#075b78] hover:via-[#087399] hover:to-[#0c113e] hover:text-white rounded-xl p-4 sm:p-5 flex items-start gap-4 sm:gap-5 bg-white shadow-md">
    <span className="text-amber-700 dark:text-solarYellow border border-amber-600 shrink-0 group-hover:text-white rounded-xl px-4 py-2 text-xl sm:text-2xl md:text-3xl font-semibold">
      0{step.id}
    </span>
    <div className="min-w-0 flex flex-col gap-1 sm:gap-2 break-words">
      <h3 className="h1Text text-base sm:text-lg md:text-[24px] font-bold">
        {step.label}
      </h3>
      <p className="pText sm:pTextSm md:pTextLg text-text/85 group-hover:text-white dark:text-gray-300">
        {step.content}
      </p>
    </div>
  </div>
);

export default WorkFlow;
