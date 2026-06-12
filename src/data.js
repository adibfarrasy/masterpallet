const ASSET = "https://www.datocms-assets.com";

export const img = (path, { w, h, fit = "crop" } = {}) => {
  if (path.startsWith("/")) return path;
  const q = new URLSearchParams({ auto: "format" });
  if (w) q.set("w", w);
  if (h) q.set("h", h);
  if (w && h) q.set("fit", fit);
  return `${ASSET}${path}?${q.toString()}`;
};

export const company = {
  name: "Master Pallet",
  tagline: "Industrial Packaging Solution",
  logo: "https://www.masterpallet.id/logo.png",
  logoMinimal: "https://www.masterpallet.id/logo-minimal.png",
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

export const productCategories = [
  {
    name: "Pallet Kayu",
    slug: "pallet-kayu-ekspor",
    img: "/products/kayu.png",
    desc: "Pallet kayu berkualitas ekspor untuk industri manufaktur dan distribusi nasional.",
    items: [
      { name: "Two-Way Entries", slug: "two-way-entries" },
      { name: "Euro Pallet", slug: "euro-pallet" },
      { name: "Peti Kayu dan Peti Kemas", slug: "peti-kayu" },
      { name: "Balok, Papon, Kayu Kaso", slug: "balok-papon-kayu-kaso" },
    ],
  },
  {
    name: "Pallet Plastik Baru",
    slug: "pallet-plastik-baru",
    img: "/products/plastik-baru.png",
    desc: "Pallet plastik baru dengan daya tahan tinggi dan desain ergonomis untuk operasi logistik.",
    items: [
      { name: "Heavy Duty HDPE", slug: "heavy-duty-hdpe" },
      { name: "Nestable Pallet", slug: "nestable-pallet" },
      { name: "Export Grade", slug: "export-grade" },
      { name: "4-Way Entry", slug: "4-way-entry" },
      { name: "Rackable Pallet", slug: "rackable-pallet" },
    ],
  },
  {
    name: "Pallet Plastik Bekas",
    slug: "pallet-plastik-bekas",
    img: "/products/plastik-bekas.png",
    desc: "Solusi ekonomis dengan kualitas terjamin untuk kebutuhan warehouse dan distribusi.",
    items: [
      { name: "Grade A", slug: "grade-a" },
      { name: "Grade B", slug: "grade-b" },
      { name: "Grade C", slug: "grade-c" },
    ],
  },
  {
    name: "Spill Pallet",
    slug: "spill-pallet",
    img: "/products/spill.png",
    desc: "Spill pallet berkualitas tinggi untuk penanganan bahan kimia dan cairan industri.",
    items: [
      { name: "Spill Pallet 1 Drum", slug: "spill-1-drum" },
      { name: "Spill Pallet 2 Drum", slug: "spill-2-drum" },
      { name: "Spill Pallet 4 Drum", slug: "spill-4-drum" },
      { name: "IBC Spill Containment", slug: "ibc-spill" },
    ],
  },
  {
    name: "Sewa Pallet",
    slug: "pallet-sewa",
    img: "/products/sewa.png",
    desc: "Solusi sewa pallet fleksibel untuk kebutuhan jangka pendek maupun panjang.",
    items: [
      { name: "Sewa Harian", slug: "sewa-harian" },
      { name: "Sewa Bulanan", slug: "sewa-bulanan" },
      { name: "Sewa Tahunan", slug: "sewa-tahunan" },
    ],
  },
  {
    name: "Keranjang Plastik",
    slug: "container-box",
    img: "/products/keranjang.png",
    desc: "Keranjang plastik serbaguna untuk penyimpanan dan distribusi produk industri.",
    items: [
      { name: "Container Box", slug: "container-box-polos" },
      { name: "Keranjang Berlubang", slug: "keranjang-berlubang" },
      { name: "Collapsible Crate", slug: "collapsible-crate" },
      { name: "Palet Kandang", slug: "palet-kandang" },
    ],
  },
  {
    name: "Tempat Sampah",
    slug: "tempat-sampah",
    img: "/products/tempat-sampah.png",
    desc: "Tempat sampah industri berkapasitas besar, kokoh dan tahan lama untuk berbagai kebutuhan.",
    items: [
      { name: "120 Liter", slug: "tempat-sampah-120l" },
      { name: "240 Liter", slug: "tempat-sampah-240l" },
      { name: "660 Liter", slug: "tempat-sampah-660l" },
      { name: "1100 Liter", slug: "tempat-sampah-1100l" },
    ],
  },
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
  {
    title: "Perbedaan Pallet Kayu dan Pallet Plastik: Mana yang Lebih Baik?",
    slug: "perbedaan-pallet-kayu-dan-pallet-plastik",
    date: "2026-05-20",
    img: "/40631/1776067032-1649399531-bekas.avif",
  },
  {
    title: "5 Keunggulan Menggunakan Spill Pallet di Industri Kimia.",
    slug: "keunggulan-spill-pallet-industri-kimia",
    date: "2026-05-14",
    img: "/40631/1771562159-screenshot_71.png",
  },
  {
    title: "Tips Merawat Pallet Plastik Agar Lebih Tahan Lama.",
    slug: "tips-merawat-pallet-plastik",
    date: "2026-05-07",
    img: "/40631/1761531095-1.png",
  },
  {
    title: "Solusi Sewa Pallet untuk Kebutuhan Distribusi Musiman.",
    slug: "solusi-sewa-pallet-distribusi-musiman",
    date: "2026-04-28",
    img: "/40631/1776067032-1649399531-bekas.avif",
  },
  {
    title: "Mengenal Standar Euro Pallet dan Penggunaannya di Indonesia.",
    slug: "standar-euro-pallet-indonesia",
    date: "2026-04-19",
    img: "/40631/1761531095-1.png",
  },
  {
    title: "Keranjang Plastik Collapsible: Solusi Hemat Ruang untuk Logistik.",
    slug: "keranjang-plastik-collapsible-hemat-ruang",
    date: "2026-04-10",
    img: "/40631/1771562159-screenshot_71.png",
  },
];

export const copy = {
  heroHeading: "Industrial Packaging Solution",
  heroTagline: "Solusi Pengemasan Industri Terdepan",
  scrollCue: "Lihat lebih lanjut",
  aboutHeading: "Mengapa Kami",
  aboutBody:
    "Master Pallet menyediakan berbagai pallet plastik dan kayu berkualitas terbaik yang memiliki harga terjangkau untuk membantu meningkatkan efisiensi, keamanan, dan efektivitas kinerja dari kegiatan operasional ekspedisi industri Anda. Karena kepuasan pelanggan adalah prioritas kami.",
  productsHeading: "Produk Kami",
  productsCaption:
    "Temukan berbagai pallet dan produk pengemasan berkualitas yang dirancang untuk memenuhi setiap kebutuhan industri Anda.",
  seeAllProducts: "Lihat Semua Produk",
  articlesHeading: "Artikel Kami",
  articlesCaption:
    "Dapatkan informasi terupdate seputar dunia logistik dan ekspedisi untuk kemajuan Industri Anda",
  seeAllArticles: "Lihat semua artikel",
  contactUs: "Hubungi Kami",
};
