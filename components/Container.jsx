import React from "react";

const Conatiner = ({ title, h1, h2, textAllign, headingLevel = "h2", onDark = false }) => {
  const Heading = headingLevel;
  return (
    <div className={`relative min-w-0 break-words flex flex-col lg:gap-2 gap-1 ${textAllign} `}>
      <div className="flex mb-2 items-center gap-2 justify-center ">
        <span aria-hidden="true" className="w-12 sm:w-20 shrink-0 h-1 bg-solarYellow rounded-sm" />
        <p className={`${onDark ? "text-solarYellow" : "text-amber-700 dark:text-solarYellow"} font-semibold md:text-2xl`}>{title}</p>
      </div>
      <Heading className={`h1Text md:h1TextLg  ${onDark ? "text-white" : "text-darkBlue/90 dark:text-gray-300"}`}>
        {h1}
      </Heading>
      <div className={`h2Text md:h2TextLg  ${onDark ? "text-white" : "text-darkBlue/90 dark:text-gray-300"}`}>
        {h2}
      </div>
    </div>
  );
};

export default Conatiner;
