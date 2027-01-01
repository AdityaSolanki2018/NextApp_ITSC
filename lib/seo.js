import { servicePages } from "@/constants/servicePages";

export const SITE_URL = "https://www.itsolutionconsultancy.in";
export const BUSINESS_NAME = "IT Solutions & Consultancy";
export const PUBLIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/gallery",
  ...servicePages.map(({ slug }) => `/${slug}`),
];

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).href;
}

export function pageMetadata({ path, title, description }) {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS_NAME,
      title,
      description,
      url,
    },
  };
}

const businessId = absoluteUrl("/#business");
const serviceAreas = ["Faridabad", "Delhi", "Noida", "Gurugram"];
const cities = (names) => names.map((name) => ({ "@type": "City", name }));

export const localBusiness = {
  "@type": "LocalBusiness",
  "@id": businessId,
  name: BUSINESS_NAME,
  url: absoluteUrl(),
  logo: absoluteUrl("/images/logoIT.png"),
  description: "CCTV, networking, IT infrastructure, server maintenance, security and computer rental services in Faridabad and Delhi NCR.",
  telephone: "+919818646026",
  email: "mahesh.solanki@gmail.com",
  foundingDate: "2018",
  address: {
    "@type": "PostalAddress",
    streetAddress: "B-210, Ground Floor, Veer Complex, Green Field Colony",
    addressLocality: "Faridabad",
    addressRegion: "Haryana",
    postalCode: "121010",
    addressCountry: "IN",
  },
  areaServed: cities(serviceAreas),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export function serviceStructuredData(page) {
  const url = absoluteUrl(`/${page.slug}`);
  const areaServed = page.slug === "solar-panel-installation-faridabad"
    ? ["Faridabad"]
    : serviceAreas;

  return {
    "@context": "https://schema.org",
    "@graph": [
      localBusiness,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.title,
        serviceType: page.name,
        description: page.desc,
        url,
        provider: { "@id": businessId },
        areaServed: cities(areaServed),
      },
    ],
  };
}
