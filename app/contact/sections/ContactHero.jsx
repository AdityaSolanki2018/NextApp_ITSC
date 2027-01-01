import Image from "next/image";
import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="relative isolate flex min-h-[380px] md:min-h-[550px] flex-col items-center justify-center gap-4 overflow-hidden px-5 pt-24 text-center">
      <Image src="/images/Herobg1.png" alt="" fill priority fetchPriority="high" sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-slate-950/50" />
      <h1 className="h1Text md:h1TextLg text-solarYellow">Contact Us</h1>
      <div className="flex items-center justify-center divide-x-4 divide-solarYellow *:px-3 h2Text md:h2TextLg">
        <Link href="/" className="text-white hover:text-solarYellow transition">Home</Link>
        <span className="text-solarYellow">Contact Us</span>
      </div>
    </section>
  );
}
