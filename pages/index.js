import Head from "next/head";
import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import Intro from "../components/Intro";
import Features from "../components/Features";
import TrustBar from "../components/TrustBar";
import Products from "../components/Products";
import Articles from "../components/Articles";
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
        <Intro />
        <Features />
        <TrustBar />
        <Products />
        <Articles />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
