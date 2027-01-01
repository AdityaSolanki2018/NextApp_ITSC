import Image from "next/image";
import Container from "@/components/Container";

const values = [
  { title: "Security", icon: "sustainability", description: "Driving solutions that prioritize your security." },
  { title: "Innovation", icon: "innovation", description: "Constantly evolving to offer state-of-the-art IT technologies." },
  { title: "Customer-centric approach", icon: "customer-centric", description: "Ensuring customer satisfaction through dedicated support and quality solutions." },
  { title: "Integrity", icon: "integrity", description: "Building trust through transparent practices and reliable services." },
  { title: "Providing value", icon: "integrity", description: "Partnering with customers and stakeholders to achieve shared goals and provide value." },
];

export default function MissionAndValues() {
  return (
    <section id="Mission" className="relative isolate my-12 overflow-hidden bg-darkBlue px-5 py-12 text-center text-white sm:px-8 lg:my-20 lg:py-20">
      <Image src="/images/abgimg.jpg" alt="" fill quality={60} sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/65" />
      <div className="mx-auto max-w-6xl">
        <Container
          onDark
          title="Our mission and values"
          h1="Driven by purpose, guided by principles."
          h2="To be a leading provider of innovative IT solutions that empower communities and industries to operate seamlessly."
          textAllign="text-center"
        />
        <div className="mt-12 flex flex-wrap justify-center gap-5 sm:gap-6">
          {values.map((value, index) => (
            <article key={value.title} className={`group flex min-h-64 w-full min-w-0 max-w-[340px] flex-col items-center rounded-lg bg-[#FAFAFA] p-6 text-slate-900 shadow-lg transition-colors sm:w-[calc(50%_-_0.75rem)] lg:w-[calc(33.333%_-_1rem)] ${index % 2 ? "hover:bg-darkBlue" : "hover:bg-[#087399]"} hover:text-white`}>
              <div className="relative mb-4 size-20 shrink-0">
                <Image src={`/icons/${value.icon}-icon.svg`} alt="" fill sizes="80px" className="group-hover:opacity-0" />
                <Image src={`/icons/${value.icon}White-icon.svg`} alt="" fill sizes="80px" className="opacity-0 group-hover:opacity-100" />
              </div>
              <h3 className="text-xl font-bold leading-snug sm:text-2xl break-words">{value.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-700 group-hover:text-white">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
