import Image from "next/image";
import Container from "@/components/Container";
import { FaFacebook } from "react-icons/fa6";

export default function Leadership() {
  return (
    <section className="flex flex-col items-center bg-[#075b78] py-8 text-white md:py-20 px-6 md:px-[50px] lg:px-[150px]">
      <Container onDark title="Leaders" h1="The People Powering IT Solutions" textAllign="text-center" />
      <div className="group flex flex-col items-center gap-3 my-12">
        <div className="relative flex size-[230px] max-w-full items-center justify-center overflow-hidden rounded-full border border-deepTeal bg-skyBlue p-1 group-hover:bg-deepTeal md:size-[250px]">
          <div className="relative size-[200px] max-w-full overflow-hidden rounded-full transition-transform duration-500 group-hover:scale-95">
            <Image src="/images/Founder.jpg" alt="Mr. Mahesh Singh Solanki, founder of ITSC" fill sizes="200px" className="object-cover" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-2 space-y-7 text-white opacity-0 transition-opacity group-hover:opacity-100">
            <FaFacebook className="-ml-1 size-6" /><FaFacebook className="ml-3 size-6" /><FaFacebook className="-ml-1 size-6" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="font-semibold">Mr. Mahesh Singh Solanki</h3>
          <p>Founder · 25+ years of IT industry experience</p>
        </div>
      </div>
    </section>
  );
}
