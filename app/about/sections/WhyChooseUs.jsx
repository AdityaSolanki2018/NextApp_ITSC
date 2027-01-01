"use client";

import Image from "next/image";
import Container from "@/components/Container";
import Slider from "react-slick";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./why-choose-us.css";

const settings = {
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 4000,
  //  speed: 500,
  slidesToShow: 3,
  pauseOnHover: true,
  pauseOnFocus: true,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 1100, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    {
      breakpoint: 768, // For screens smaller than 768px (md and below)
      settings: {
        slidesToShow: 1, // Show 1 slide
        slidesToScroll: 1, // Scroll 1 slide
        infinite: true,
        autoplay: true,
        autoplaySpeed: 4000, // Disable infinite scrolling
        arrows: false, // Hide arrows
      },
    },
  ],
};

export default function WhyChooseUs() {
  const sliderRef = useRef(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused) sliderRef.current?.slickPause();
    else sliderRef.current?.slickPlay();
  }, [paused]);
  return (
    <section
      id="WhyUs"
      className="my-[50px] md:my-16 px-5 sm:px-8 lg:px-16"
    >
      <Container
        title={"Why Choose Us"}
        h1={<span>Why choose us for IT solutions</span>}
        h2={"Tailored IT infrastructure and responsive customer support"}
        textAllign={"text-center "}
      />
      <div className="slider-container">
        <Slider ref={sliderRef} className="py-10" {...settings} autoplay={!paused}>
          {/* Card 1 */}
          <div className="border-blue border-2 bg-[#FAFAFA] dark:bg-gray-800 text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 min-w-0 break-words h-auto min-h-[300px]">
            <div className="flex justify-center mb-4">
              <Image
                src={"/icons/sketch.png"}
                width={100}
                height={100}
                alt="Integrity"
                className="w-[100px] h-[100px] "
              />
            </div>
            <h3 className="text-base sm:text-xl font-bold mb-2 dark:text-white">
              100% Customizable IT Plans
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-white">
              Tailored Solutions Designed To Meet Your IT Needs, Ensuring
              Maximum Efficiency
            </p>
          </div>

          {/* Card 2 */}
          <div className="border-blue border-2 bg-[#FAFAFA] dark:bg-gray-800 text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 min-w-[80px] h-[260px]">
            <div className="flex justify-center mb-4">
              <Image
                src={"/icons/meeting.png"}
                width={100}
                height={100}
                alt="Integrity"
                className="w-[100px] h-[100px] "
              />
            </div>
            <h3 className="text-base sm:text-xl font-bold mb-2 dark:text-white">
              Certified IT Experts
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-white">
              Our Team Comprises Experienced And Accredited Professionals
              Dedicated To Excellence.
            </p>
          </div>

          {/* Card 3 */}
          <div className="border-blue border-2 bg-[#FAFAFA] dark:bg-gray-800 text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 min-w-[80px] h-[260px]">
            <div className="flex justify-center mb-4">
              <Image
                src={"/icons/support.png"}
                width={100}
                height={100}
                alt="Integrity"
                className="w-[100px] h-[100px] "
              />
            </div>
            <h3 className="text-base sm:text-xl font-bold mb-2 dark:text-white">
              24/7 Customer Support
            </h3>
            <p className="text-sm sm:text-base text-gray-600 dark:text-white">
              We're Here To Assist You Anytime, Ensuring A smooth And
              Hassle-Free Experience.
            </p>
          </div>
        </Slider>
        <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play benefits carousel" : "Pause benefits carousel"} className="mx-auto mt-3 flex min-h-10 min-w-10 items-center justify-center rounded-full bg-gray-100 text-darkBlue dark:bg-gray-700 dark:text-white">
          {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
        </button>
      </div>
    </section>
  );
}
