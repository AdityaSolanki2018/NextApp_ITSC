import Image from "next/image";
import Container from "@/components/Container";

export default function MissionAndValues() {
  return (
    <section
      id="Mission"
      style={{ backgroundImage: "url('/images/abgimg.jpg')" }}
      className="relative py-10 sm:py-14 lg:py-20 min-h-[600px] my-[50px] md:my-[100px]  bg-cover bg-center bg-no-repeat  z-10  mx-auto text-center px-4 sm:px-6 lg:px-8 text-white"
    >
      {/* Overlay */}
      <div className="bg-black/50 hidden md:block absolute inset-0"></div>
      {/* image blob */}
      <Container
        title={"Our Mission and Values"}
        h1={<span>Driven By Purpose, Guided By Principles.</span>}
        h2={
          "To be the leading provider of innovative IT solutions that empower communities and industries to  seamlessly."
        }
        textAllign={"text-center"}
      />

      {/* Values Section */}
      <div className="flex flex-wrap flex-col md:absolute md:mt-28 md:left-28 z-50  items-center justify-center md:flex-row  gap-4 md:gap-8 mx-auto py-10 my-[60px] *:h-[260px] *:w-[300px] bg-cyan-100 sm:bg-transparent">
        {/* Card 1 */}
        <div className="group lg:motion-preset-oscillate motion-duration-2000   hover:bg-blue hover:text-white bg-[#FAFAFA] text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ">
          <div className="flex justify-center mb-4">
            <Image
              src={"/icons/sustainability-icon.svg"}
              width={80}
              height={80}
              alt="Security"
              className="group-hover:hidden"
            />
            <Image
              src={"/icons/sustainabilityWhite-icon.svg"}
              width={80}
              height={80}
              alt="Security"
              className="group-hover:block hidden"
            />
          </div>
          <h3 className="text-base sm:text-2xl font-bold mb-2 h1Text mt-2">
            Security
          </h3>
          <p className=" group-hover:text-white pText">
            Driving solutions that prioritize your security.
          </p>
        </div>

        {/* Card 2 */}
        <div className="group lg:motion-preset-oscillate motion-duration-2000  hover:bg-darkBlue hover:text-white bg-[#FAFAFA] text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ">
          <div className="flex justify-center mb-4">
            <Image
              src={"/icons/innovation-icon.svg"}
              width={80}
              height={80}
              alt="Innovation"
              className="group-hover:hidden"
            />
            <Image
              src={"/icons/innovationWhite-icon.svg"}
              width={80}
              height={80}
              alt="Innovation"
              className="group-hover:block hidden"
            />
          </div>
          <h3 className="text-base sm:text-2xl font-bold mb-2 h1Text mt-2">
            Innovation
          </h3>
          <p className="text-sm sm:text-base text-gray-600 group-hover:text-white pText">
            Constantly evolving to offer state-of-the-art IT technologies.
          </p>
        </div>

        {/* Card 3 */}
        <div className=" group lg:motion-preset-oscillate motion-duration-2000 hover:bg-blue hover:text-white bg-[#FAFAFA] text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ">
          <div className="flex justify-center mb-4">
            <Image
              src={"/icons/customer-centric-icon.svg"}
              width={85}
              height={85}
              alt="Customer-Centric Approach"
              className="group-hover:hidden"
            />
            <Image
              src={"/icons/customer-centricWhite-icon.svg"}
              width={80}
              height={80}
              alt="Customer-Centric Approach"
              className="group-hover:block hidden"
            />
          </div>
          <h3 className="text-base sm:text-2xl font-bold mb-2 h1Text mt-2">
            Customer-Centric Approach
          </h3>
          <p className="text-sm sm:text-base text-gray-600 group-hover:text-white pText">
            Ensuring customer satisfaction through dedicated support and
            quality solutions.{" "}
          </p>
        </div>

        {/* Card 4 */}
        <div className="group lg:motion-preset-oscillate motion-duration-2000  hover:bg-darkBlue hover:text-white bg-[#FAFAFA] text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ">
          <div className="flex justify-center mb-4">
            <Image
              src={"/icons/integrity-icon.svg"}
              width={80}
              height={80}
              alt="Integrity"
              className="group-hover:hidden"
            />
            <Image
              src={"/icons/integrityWhite-icon.svg"}
              width={80}
              height={80}
              alt="Integrity"
              className="group-hover:block hidden"
            />
          </div>
          <h3 className="text-base sm:text-2xl font-bold mb-2 h1Text mt-2">
            Integrity
          </h3>
          <p className="text-sm sm:text-base text-gray-600 group-hover:text-white pText">
            Building trust through transparent practices and reliable services
          </p>
        </div>

        {/* Card 5 */}
        <div className="group lg:motion-preset-oscillate motion-duration-2000  hover:bg-blue hover:text-white bg-[#FAFAFA] text-black p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ">
          <div className="flex justify-center mb-4">
            <Image
              src={"/icons/integrity-icon.svg"}
              width={80}
              height={80}
              alt="Providing Value"
              className="group-hover:hidden"
            />
            <Image
              src={"/icons/integrityWhite-icon.svg"}
              width={80}
              height={80}
              alt="Providing Value"
              className="group-hover:block hidden"
            />
          </div>
          <h3 className="text-base sm:text-2xl font-bold mb-2 h1Text mt-2">
            Providing Value
          </h3>
          <p className="text-sm sm:text-base text-gray-600 group-hover:text-white pText">
            Partnering with customers and stakeholders to achieve shared goals
            and provide value.
          </p>
        </div>
      </div>
    </section>
  );
}
