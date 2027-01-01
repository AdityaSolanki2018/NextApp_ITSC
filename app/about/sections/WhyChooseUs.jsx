"use client";

import Image from "next/image";
import Container from "@/components/Container";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const settings = {
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 4000,
  //  speed: 500,
  slidesToShow: 3, // Show 3 slides on larger screens
  slidesToScroll: 1,
  responsive: [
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
  return (
    <section
      id="WhyUs"
      className="my-[50px] md:my-48 px-6 md:px-[50px] lg:px-[150px]"
    >
      <Container
        title={"Why Choose Us"}
        h1={<span>Why We're The Best Choice For Expert IT Solutions</span>}
        h2={"Discover How We Stand Out In The World Of Renewable Energy"}
        textAllign={"text-center "}
      />
      <div className="slider-container">
        <Slider className="py-10" {...settings}>
          {/* Card 1 */}
          <div className="border-blue border-2 bg-[#FAFAFA] dark:bg-gray-800 text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 min-w-[80px] h-[260px]">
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
      </div>
    </section>
  );
}
