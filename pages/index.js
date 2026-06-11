import Head from "next/head";
import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import TrustBadge from "../components/TrustBadge";
import FeaturedBanner from "../components/FeaturedBanner";
import Articles from "../components/Articles";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import { company } from "../src/data";

const TITLE = "Supplier Palet Plastik dan Palet Kayu | Master Pallet";
const DESC =
  "Master Pallet menyediakan pallet plastik dan pallet kayu berkualitas terbaik dengan harga terjangkau untuk meningkatkan efisiensi kegiatan ekspedisi Anda";

export default function Home() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="id" />
        <meta property="og:site_name" content="Master Pallet" />
        <meta property="og:image" content={`${company.ogImage}?auto=format&fit=max&w=1200`} />
        <meta name="twitter:card" content="summary" />
      </Head>

      <Header />
      <main>
        <HeroBanner />
        <TrustBadge />
        <FeaturedBanner />
        <Articles />
        <ContactForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
