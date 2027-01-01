import "@fontsource-variable/montserrat";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-700.css";
import "../styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteShell from "@/components/SiteShell";
import { SITE_URL } from "@/lib/seo";
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Top CCTV and IT Solutions in Faridabad | Server Maintenance, Networking and Firewall Solutions for your Business",
  description: "IT Solutions & Consultancy provides CCTV installation, networking, IT infrastructure, server maintenance and laptop rentals in Faridabad and Delhi NCR.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={``}>
        <SiteShell header={<Header />} footer={<Footer />}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
