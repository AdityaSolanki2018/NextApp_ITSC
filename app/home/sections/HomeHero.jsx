import Image from "next/image";
import Button from "@/components/Button";
import { FaPlay } from "react-icons/fa6";
import Link from "next/link";

export default function HomeHero() {
  return (
    <>
      <div className="absolute -top-6 z-0">
        <Image
          src={"/images/Herobg1.png"}
          width={900}
          height={800}
          alt="rect"
          className="block min-h-[410px] max-h-[700px] w-screen blur-sm dark:bg-gray-900"
        />

        <div className="absolute md:-top-[57px] -top-[120px]  -left-6 -right-5 z-10 ">
          <div className="bg-[#f2f2f2] dark:bg-gray-900 relative h-52 -rotate-[2deg] min-w-[500px]">
            <div className="bg-[#f2f2f2]  dark:bg-gray-900 absolute lg:bottom-0 lg:left-24 bottom-1 rotate-[42deg] h-28 lg:w-56 w-36 rounded-xl -z-10" />
          </div>
        </div>
      </div>

      <div className="text-white max-w-[780px] my-24 md:my-56 mx-8 md:mx-20 lg:mx-32 border-l-4 pl-2 md:pl-5 border-solarYellow">
        <h1 className="h1Text  md:h1TextLg motion-preset-slide-left">
          One Stop {""}
          <br />
          <span className="text-solarYellow hover:motion-preset-pop motion-duration-2000">
          Solution{" "}
          </span>
          For All Your IT
          <span className="text-solarYellow hover:motion-preset-pop motion-duration-2000">
          {" "}
          Needs!{" "}
          </span>
        </h1>
        <h2 className="h2Text md:h2TextLg mt-1 motion-preset-blur-right motion-duration-2000">
          We provide most reliable <br className="hidden md:block" />
          Security, Networking and IT infrastructure Solutions.{" "}
        </h2>
        <div className="flex items-center gap-3 md:gap-5 my-4">
          <Link href={"/contact"}>
            <Button text={"let's talk"} />
          </Link>
          <button className=" text-solarYellow hover:animate-pulse border border-solarYellow rounded-full p-2.5">
            <FaPlay />
          </button>
        </div>
      </div>
    </>
  );
}
