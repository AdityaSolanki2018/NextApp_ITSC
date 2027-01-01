import Image from "next/image";
import Container from "@/components/Container";

export default function CompanyOverview() {
  return (
    <div className="my-24 mt-32 md:mt-44 mb-20 mx-8 md:mx-20 lg:mx-32 z-20 *:py-6 relative">
      <Image
        src={"/images/bgspot.png"}
        width={533}
        height={430}
        alt="img"
        className="-z-30 absolute w-full max-h-[780px] md:-top-10 bottom-0  right-8"
      />
      <Container
        title={"About IT Solutions"}
        h1={
          <span>
            Your <span className="text-blue">Trusted</span> Partner in{" "}
            <span className="text-solarYellow">
              IT Insfrastructure and Services
            </span>
          </span>
        }
        h2={"Learn about our journey and how we bring IT solutions to life."}
        textAllign={"text-center md:max-w-[700px] mx-auto"}
      />
      <div
        style={{ backgroundImage: "url('/images/aboutbg.png')" }}
        className="flex flex-col items-center mx-auto md:-space-y-32 -space-y-12 md:my-2 "
      >
        <div className="flex  gap-1 items-start md:gap-2 relative">
          <div className="absolute -top-5 -left-6 w-[320px] rounded-lg hidden md:block pText p-2 md:p-5 border-8 border-white bg-blue text-white">
            <p>
              Founded in 2015. IT Solutions and Constantly Installed 2000+
              CCTV Cameras and Partnered with various organisations.
            </p>
          </div>
          <Image
            src={"/images/rental.png"}
            width={175}
            height={220}
            alt="img"
            className="h-[220px] lg:min-w-[550px] md:h-[400px]"
          />
          <div className="flex flex-col md:gap-2 gap-1">
            <Image
              src={"/images/networking.jpg"}
              width={175}
              height={110}
              alt="img"
              className="lg:min-w-[400px] md:h-[200px] h-[110px]"
            />
            <Image
              src={"/images/repair.jpg"}
              width={175}
              height={110}
              alt="img"
              className="lg:min-w-[400px] md:h-[200px] h-[110px]"
            />
          </div>
        </div>
        <div className="md:min-w-[630px] z-10  w-[300px] pText p-2 md:p-3 border-4 border-white bg-blue text-white">
          <p>Founded in 2015. IT Solutions and Constantly Installed 2000+
              CCTV Cameras and Partnered with various organisations.
              WHY CHOOSE US?
              Trusted by customers High-quality genuine products
              and equipments. Excellent Customer support with our expert IT
              Team Fast and exceptional service</p>
        </div>
      </div>
    </div>
  );
}
