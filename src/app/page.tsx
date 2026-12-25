import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import CommonGround from "@/components/CommonGround";
import CustomProjects from "@/components/CustomProjects";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { FOUNDER } from "@/data/company";
import { SITE_URL } from "@/data/products";

/** Liga a empresa ao fundador para os buscadores */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "HelpFlux",
  legalName: "HELPFLUX SOLUÇÕES EM TECNOLOGIA LTDA",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/brand/symbol-512.svg`,
  email: "contato@helpflux.com.br",
  sameAs: ["https://instagram.com/helpflux"],
  founder: {
    "@type": "Person",
    name: FOUNDER.name,
    url: FOUNDER.site,
    sameAs: FOUNDER.profiles,
  },
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Products />
        <CommonGround />
        <CustomProjects />
        <About />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
