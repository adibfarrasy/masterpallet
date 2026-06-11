import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { Button } from "./Bits";

const Section = styled.section`
  background: ${theme.colors.bg};
  display: flex;
  min-height: 500px;
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  flex: 0 0 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 5rem 5vw;
  @media (min-width: 1440px) {
    padding-left: calc((100vw - 80rem) / 2 + 2.5rem);
    padding-right: 4rem;
  }
  @media (max-width: 767px) {
    padding: 3rem 5vw;
  }
`;

const Eyebrow = styled.p`
  font-size: 0.6875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.charcoal};
  margin-bottom: 0.875rem;
`;

const Heading = styled.h2`
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  line-height: 1.15;
  color: ${theme.colors.ink};
  margin-bottom: 1.5rem;
`;

const Checklist = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.625rem 1.5rem;
  margin-bottom: 2.25rem;
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.ink};
  svg {
    flex-shrink: 0;
    color: ${theme.colors.yellow};
  }
`;

const Right = styled.div`
  flex: 0 0 50%;
  position: relative;
  overflow: hidden;
  background: ${theme.colors.offWhite};
  min-height: 280px;
  @media (max-width: 767px) {
    flex: none;
    height: 65vw;
    max-height: 360px;
  }
`;

const DiamondWrap = styled.div`
  position: absolute;
  inset: 0;
  clip-path: polygon(8% 0, 100% 0, 100% 100%, 0% 100%);
  @media (max-width: 767px) {
    clip-path: none;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
`;

const CHECK_ITEMS = [
  "Pengiriman Tepat Waktu",
  "15+ Tahun Pengalaman",
  "Solusi Kustom",
  "Layanan Purna Jual",
];

export default function TrustBar() {
  return (
    <Section>
      <Left>
        <Eyebrow>Tersedia untuk Semua Industri</Eyebrow>
        <Heading>
          Pilihan Tepat untuk Operasi Pengemasan yang Efisien
        </Heading>
        <Checklist>
          {CHECK_ITEMS.map((item) => (
            <Item key={item}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {item}
            </Item>
          ))}
        </Checklist>
        <div>
          <Button href="/produk">Produk Kami</Button>
        </div>
      </Left>
      <Right>
        <DiamondWrap>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/products/keranjang.png" alt="Produk Master Pallet" loading="lazy" />
        </DiamondWrap>
      </Right>
    </Section>
  );
}
