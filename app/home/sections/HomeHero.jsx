import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaLocationDot } from "react-icons/fa6";

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-darkBlue text-white pt-28 pb-20 md:pt-44 md:pb-28">
      <Image src="/images/Herobg1.png" alt="IT infrastructure and security technology" fill priority fetchPriority="high" sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 -z-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        <p className="inline-flex items-center gap-2 mb-5 text-solarYellow font-semibold"><FaLocationDot /> Faridabad · Delhi · Noida · Gurugram</p>
        <h1 className="max-w-4xl text-4xl md:text-6xl font-bold leading-tight tracking-tight">IT Infra, Networking, <span className="text-solarYellow">IP/HD CCTV &amp; Security Solution in Faridabad</span></h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-slate-200">Integrated CCTV, Biometric & Access Control Security Solutions | IT Infrastructure, Networking, Laptop & Desktop Support in Delhi NCR.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/contact#query-form" className="rounded-md bg-solarYellow text-darkBlue px-5 py-3 hover:bg-yellow-300">Request a quote</Link>
          <a href="tel:+919818646026" className="flex items-center gap-2 rounded-md border border-white/70 px-5 py-3 text-white hover:bg-white/10"><FaPhone /> 9818646026</a>
        </div>
        <p className="mt-8 text-sm text-slate-200">B-210, Veer Complex, Green Field Colony, Faridabad · Established in 2018</p>
      </div>
    </section>
  );
}
