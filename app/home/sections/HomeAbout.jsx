import Image from "next/image";
import AboutSec from "@/components/sections/AboutSec";

export default function HomeAbout() {
  return (
    <section className="mx-auto my-16 grid max-w-7xl items-center gap-10 px-6 sm:px-10 lg:my-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] dark:bg-gray-900">
      <div className="relative isolate mx-auto w-full max-w-[350px] pb-10 pr-5 lg:pb-12 lg:pr-8">
        <div aria-hidden="true" className="absolute bottom-0 left-0 -z-10 h-4/5 w-4/5 rounded-sm bg-darkBlue dark:bg-blue-800" />
        <div className="relative ml-3 aspect-[7/8] bg-white p-2 shadow-lg dark:bg-darkBlue">
        <Image
          src="/images/aboutImg.avif"
          fill
          alt="About Image"
          sizes="(max-width: 400px) 85vw, 350px"
          className="object-contain p-2"
        />
        </div>
        <div className="absolute bottom-0 right-0 flex size-28 flex-col items-center justify-center rounded-full border-4 border-white bg-solarYellow text-center text-darkBlue shadow dark:border-slate-800">
          <p className="font-bold text-3xl">12+</p>
          <p className="px-2 text-sm leading-tight">years in business</p>
        </div>
      </div>
      <AboutSec />
    </section>
  );
}
