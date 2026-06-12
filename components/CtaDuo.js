import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { Button } from "./Bits";

const Wrap = styled.section`
  display: flex;
  min-height: 420px;
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;

const Panel = styled.div`
  flex: 0 0 50%;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 2.75rem 3rem;
  min-height: 300px;
  isolation: isolate;
  @media (max-width: 767px) {
    flex: none;
    height: 72vw;
    max-height: 400px;
    padding: 2rem 5vw;
  }
`;

const PanelBg = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
`;

const PanelScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    to top,
    rgba(17, 17, 17, 0.88) 0%,
    rgba(17, 17, 17, 0.45) 60%,
    rgba(17, 17, 17, 0.1) 100%
  );
`;

const PanelHeading = styled.h2`
  font-size: clamp(1.625rem, 2.8vw, 2.375rem);
  font-weight: 700;
  color: #fff;
  line-height: 1.15;
  margin-bottom: 0.625rem;
`;

const PanelBody = styled.p`
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 1.5rem;
`;

const PANELS = [
  {
    img: "/products/plastik-bekas.png",
    heading: "Temukan Produk Kami",
    body: "Pilihan pallet plastik dan kayu terlengkap untuk setiap kebutuhan industri Anda.",
    cta: "Lihat Produk",
    href: "/produk",
  },
  {
    img: "/products/sewa.png",
    heading: "Butuh Konsultasi?",
    body: "Tim kami siap membantu menemukan solusi pengemasan terbaik untuk operasi Anda.",
    cta: "Hubungi Kami",
    href: "/kontak",
  },
];

export default function CtaDuo() {
  return (
    <Wrap>
      {PANELS.map((p) => (
        <Panel key={p.href}>
          <PanelBg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={p.heading} loading="lazy" />
          </PanelBg>
          <PanelScrim />
          <PanelHeading>{p.heading}</PanelHeading>
          <PanelBody>{p.body}</PanelBody>
          <div>
            <Button href={p.href}>{p.cta}</Button>
          </div>
        </Panel>
      ))}
    </Wrap>
  );
}
