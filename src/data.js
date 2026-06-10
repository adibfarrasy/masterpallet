// Content layer — mirrors the DatoCMS fields the live site loads at build time.
// Editing here is the local equivalent of editing the CMS.

const ASSET = "https://www.datocms-assets.com";

// DatoCMS image helper: CDN does resize + format negotiation (webp/avif).
export const img = (path, { w, h, fit = "crop" } = {}) => {
  const q = new URLSearchParams({ auto: "format" });
  if (w) q.set("w", w);
  if (h) q.set("h", h);
  if (w && h) q.set("fit", fit);
  return `${ASSET}${path}?${q.toString()}`;
};

export const company = {
  name: "Master Pallet",
  tagline: "Industrial Packaging Solution",
  logo: "https://www.masterpallet.id/logo.png", // colored logo (header, light bg)
  logoMinimal: "https://www.masterpallet.id/logo-minimal.png", // white logo (footer, dark bg)
  ogImage: `${ASSET}/40631/1610455860-master-pallet-logo.jpg`,
  email: "sales@masterpallet.net",
  officePhoneDisplay: "021 3970 2456",
  officePhoneLink: "+622139702456",
  mobilePhoneDisplay: "0811 1199 104",
  mobilePhoneLink: "+628111199104",
  whatsapp: "628111199104",
  businessDays: "Senin–Jumat",
  businessHours: "08:00–17:00",
  addresses: [
    {
      label: "Jakarta Area",
      body: "Town House Emerald No. 83 BGM-PIK Kamal Muara RT 06/RW 02, Penjaringan, Jakarta Utara, DKI Jakarta 14470",
    },
    {
      label: "Jawa Timur Area",
      body: "Jl. Raya Raos Pecinan, Desa Carat, Kejapanan, Pasuruan, Jawa Timur 67155",
    },
  ],
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.146350676988!2d106.77717155154589!3d-6.1109898955534065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1dacb5c73d2b%3A0x580278a62be3a016!2sMaster%20Pallet!5e0!3m2!1sen!2sid!4v1640787192205!5m2!1sen!2sid",
};

export const nav = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/produk", hasMega: true },
  { label: "Artikel", href: "/artikel" },
  { label: "Kontak", href: "/kontak" },
];

// Hero slideshow — banner images + 1 product video, hosted on DatoCMS / YouTube.
// (Welcome/feature composite "1649830676-2.png" promoted to the <Features> section.)
export const slides = [
  { type: "video", youtubeId: "5VcE7j7j8Gk", alt: "Profil Master Pallet" },
  { type: "image", src: "/40631/1650944930-47.png", alt: "Pallet plastik Master Pallet" },
  { type: "image", src: "/40631/1650944942-48.png", alt: "Pallet kayu ekspor" },
  { type: "image", src: "/40631/1650944962-49.png", alt: "Pallet plastik baru" },
  { type: "image", src: "/40631/1650944966-50.png", alt: "Pallet plastik bekas" },
  { type: "image", src: "/40631/1650944976-51.png", alt: "Spill pallet" },
  { type: "image", src: "/40631/1650944985-52.png", alt: "Pallet sewa" },
  { type: "image", src: "/40631/1650945002-53.png", alt: "Keranjang plastik" },
];

// "Welcome to Master Pallet" feature band (content from the company's own banner)
export const features = {
  heading: "Selamat Datang di Master Pallet",
  subheading: "Solusi Pengemasan Industri Anda",
  image: "/40631/1649399755-ekspor.jpg",
  items: [
    {
      icon: "globe",
      title: "Konsistensi",
      desc: "Berdiri sejak 2011, kami telah berkecimpung di industri pengemasan & manufaktur selama bertahun-tahun.",
    },
    {
      icon: "target",
      title: "Pelayanan",
      desc: "Kami terbiasa melayani semua jenis pelanggan, lokal maupun global, besar maupun kecil.",
    },
    {
      icon: "check",
      title: "Komitmen",
      desc: "Kami memastikan kebutuhan pelanggan terpenuhi dengan pengiriman produk tepat waktu, berkualitas tinggi, dan harga terjangkau.",
    },
    {
      icon: "box",
      title: "Produksi",
      desc: "Kami memiliki lini produksi yang terdiri dari tiga produk utama: pallet kayu (baru), pallet kayu (rekondisi), dan pallet plastik.",
    },
    {
      icon: "award",
      title: "Pencapaian",
      desc: "Kami memiliki total 9 workshop yang berlokasi di Jawa Barat dan Jawa Tengah. Kapasitas produksi mencapai 30.000–50.000 pcs pallet per bulan.",
    },
  ],
};

export const productCategories = [
  { name: "Pallet Kayu", slug: "pallet-kayu-ekspor", img: "/40631/1649399755-ekspor.jpg" },
  { name: "Pallet Plastik Baru", slug: "pallet-plastik-baru", img: "/40631/1649399689-hal-2.jpg" },
  { name: "Pallet Plastik Bekas", slug: "pallet-plastik-bekas", img: "/40631/1649399514-new.jpg" },
  { name: "Spill Pallet", slug: "spill-pallet", img: "/40631/1721879047-landing-page.jpg" },
  { name: "Pallet Sewa", slug: "pallet-sewa", img: "/40631/1649399420-sewa.jpg" },
  { name: "Keranjang Plastik", slug: "container-box", img: "/40631/1756884016-screenshot_16.png" },
  { name: "Tempat Sampah", slug: "tempat-sampah", img: "/40631/1767775311-whatsapp-image-2025-12-09-at-15-14-19-1.jpeg" },
];

export const articles = [
  {
    title: "Mengapa Memilih Tempat Sampah 120 Liter? Dari Master Pallet.",
    slug: "mengapa-memilih-tempat-sampah-120-liter-dari-master-pallet",
    date: "2026-06-09",
    img: "/40631/1771562159-screenshot_71.png",
  },
  {
    title: "Pallet Plastik Baru Pilihan Tepat untuk Industri Manufaktur.",
    slug: "pallet-plastik-baru-pilihan-tepat-untuk-industri-manufaktur",
    date: "2026-06-02",
    img: "/40631/1776067032-1649399531-bekas.avif",
  },
  {
    title: "Pallet Kandang Plastik 100x60 Berkualitas untuk Warehouse.",
    slug: "pallet-kandang-plastik-100x60-berkualitas-untuk-warehouse",
    date: "2026-05-29",
    img: "/40631/1761531095-1.png",
  },
];

// Section copy (DatoCMS `page` + `layoutTranslation` fields)
export const copy = {
  heroHeading: "Industrial Packaging Solution",
  scrollCue: "Lihat lebih lanjut",
  aboutHeading: "Mengapa Kami",
  aboutBody:
    "Master Pallet menyediakan berbagai pallet plastik dan kayu berkualitas terbaik yang memiliki harga terjangkau untuk membantu meningkatkan efisiensi, keamanan, dan efektivitas kinerja dari kegiatan operasional ekspedisi industri Anda. Karena kepuasan pelanggan adalah prioritas kami.",
  productsHeading: "Produk Kami",
  productsCaption: "Lihat dan Temukan pallet yang sudah disesuaikan dengan kebutuhan Anda",
  seeAllProducts: "Lihat Semua Produk",
  articlesHeading: "Artikel Kami",
  articlesCaption:
    "Dapatkan informasi terupdate seputar dunia logistik dan ekspedisi untuk kemajuan Industri Anda",
  seeAllArticles: "Lihat semua artikel",
  contactUs: "Hubungi kami",
};
