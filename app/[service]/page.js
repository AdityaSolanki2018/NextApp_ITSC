import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicePages } from "@/constants/servicePages";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, serviceStructuredData } from "@/lib/seo";

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ service: slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { service } = await params;
  const page = servicePages.find(item => item.slug === service);
  if (!page) notFound();
  return pageMetadata({
    path: `/${page.slug}`,
    title: `${page.title} | IT Solutions & Consultancy`,
    description: page.desc,
  });
}

export default async function ServicePage({ params }) {
  const { service } = await params;
  const page = servicePages.find(item => item.slug === service);
  if (!page) notFound();
  const related = servicePages.filter(item => item.slug !== service);
  return (
    <main className="bg-white dark:bg-gray-900 text-slate-800 dark:text-gray-200 pt-24 md:pt-28">
      <JsonLd data={serviceStructuredData(page)} />
      <section className="bg-darkBlue text-white">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Link href="/#Services" className="text-solarYellow text-sm">Home / Services</Link>
            <h1 className="mt-5 text-4xl md:text-5xl font-bold leading-tight">{page.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-200">{page.desc}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact#query-form" className="rounded-md bg-solarYellow text-darkBlue px-5 py-3">Request a quote</Link>
              <a href="tel:+919818646026" className="rounded-md border border-white/50 px-5 py-3">Call 9818646026</a>
            </div>
          </div>
          {page.image && <div className="relative min-h-64 md:min-h-80 rounded-xl overflow-hidden"><Image src={page.image} alt={page.name} fill quality={65} sizes="(min-width: 1152px) 536px, (min-width: 768px) calc(50vw - 2.5rem), calc(100vw - 3rem)" className="object-cover" priority fetchPriority="high" /></div>}
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-[1fr_260px] gap-12">
        <article className="min-w-0 break-words space-y-8 text-base leading-7">
          {page.sections.map(section => <section key={section.heading}><h2 className="text-2xl font-bold mb-3 text-darkBlue dark:text-white">{section.heading}</h2><p>{section.text}</p></section>)}
          <section className="border-t pt-7">
            <h2 className="text-2xl font-bold mb-3 text-darkBlue dark:text-white">Discuss your project with ITSC</h2>
            <p>IT Solutions & Consultancy was established in 2018 and serves enquiries from Faridabad, Delhi, Noida and Gurugram. Our registered office is at B-210, Ground Floor, Veer Complex, Green Field Colony, Faridabad, Haryana 121010. Our founder brings 25+ years of IT industry experience, including his work before establishing the company.</p>
            <p className="mt-3">When contacting us, tell us your site location, project deadline, existing equipment and any specific requirements you have. Providing this information early helps the team understand the scope and prepare an appropriate proposal. You can reach us Monday to Saturday, 9 AM to 6 PM, or send an enquiry through the website. Final availability, pricing, service coverage and support arrangements can be confirmed with our team.</p>
            <Link href="/contact#query-form" className="inline-block mt-5 bg-darkBlue text-white rounded-md px-5 py-3">Submit an enquiry</Link>
          </section>
        </article>
        <aside className="min-w-0 break-words border-l-0 lg:border-l border-slate-200 lg:pl-6">
          <h2 className="font-bold text-lg mb-4">Explore more services</h2>
          <ul className="space-y-4 text-sm">{related.map(item => <li key={item.slug}><Link prefetch={false} href={`/${item.slug}`} className="text-[#087399] dark:text-lightBlue hover:underline">{item.name}</Link></li>)}</ul>
        </aside>
      </div>
    </main>
  );
}
