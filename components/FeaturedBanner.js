import { useRef } from "react";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import Container from "./Container";
import { Button } from "./Bits";
import { productCategories, copy, img } from "../src/data";

const Section = styled.section`
  background: #fff;
  padding: 7rem 0;
  border-bottom: 1px solid ${theme.colors.hairline};
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 20rem 1fr;
  align-items: start;
  gap: 3rem;
  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const Sidebar = styled.div`
  @media (min-width: 960px) {
    position: sticky;
    top: 5rem;
  }
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 4vw, 3.75rem);
  font-weight: 700;
  color: ${theme.colors.ink};
  line-height: 1.1;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: ${theme.colors.steel};
  line-height: 1.6;
  margin-bottom: 2.5rem;
`;


const TrackWrap = styled.div`
  position: relative;
  z-index: 1;
`;

const ArrowBtn = styled.button`
  position: absolute;
  top: 8.4375rem; /* desktop: centers on 4:3 image at calc(100%/3) card width */
  @media (max-width: 959px) {
    top: 3.5rem; /* mobile: centers on 4:3 image at 66.667% card width */
  }
  z-index: 2;
  width: 2.75rem;
  height: 2.75rem;
  background: ${theme.colors.yellow};
  color: #fff;
  display: grid;
  place-items: center;
  border: none;
  cursor: pointer;
  transition: background 0.15s ease;
  &:hover { background: ${theme.colors.yellowDark}; }
  &.prev { left: -1.375rem; }
  &.next { right: -1.375rem; }
`;

const Track = styled.div`
  display: flex;
  gap: 0;
  overflow-x: auto;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
`;

const Card = styled.a`
  flex: 0 0 calc(100% / 3);
  display: flex;
  flex-direction: column;
  background: #fff;
  overflow: hidden;
  @media (max-width: 959px) {
    flex: 0 0 66.667%;
  }
`;

const CardImg = styled.div`
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #fff;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  ${Card}:hover & img { transform: scale(1.04); }
`;

const CardBody = styled.div`
  padding: 1.5rem 1.5rem 2rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  @media (max-width: 959px) {
    padding-left: 0;
  }
`;

const CardName = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.ink};
  line-height: 1.2;
`;

const CardDesc = styled.p`
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${theme.colors.steel};
  flex: 1;
`;

const ViewAll = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.ink};
  padding-bottom: 3px;
  border-bottom: 2px solid ${theme.colors.yellow};
`;

export default function FeaturedBanner() {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * (trackRef.current.offsetWidth / 3), behavior: "smooth" });
  };

  return (
    <Section>
      <Container>
        <Layout>
          <Sidebar>
            <Title>Produk Kami</Title>
            <Subtitle>Lihat dan Temukan pallet yang sudah disesuaikan dengan kebutuhan Anda</Subtitle>
            <Button href="/produk">Lihat Semua Produk</Button>
          </Sidebar>

          <TrackWrap>
            <ArrowBtn className="prev" onClick={() => scroll(-1)} aria-label="Sebelumnya">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </ArrowBtn>
            <ArrowBtn className="next" onClick={() => scroll(1)} aria-label="Berikutnya">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </ArrowBtn>
            <Track ref={trackRef}>
            {productCategories.map((c) => (
              <Card key={c.slug} href={`/kategori/${c.slug}`}>
                <CardImg>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(c.img, { w: 600, h: 450 })} alt={c.name} loading="lazy" />
                </CardImg>
                <CardBody>
                  <CardName>{c.name}</CardName>
                  <CardDesc>{c.desc}</CardDesc>
                  <ViewAll>
                    Lihat Semua
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </ViewAll>
                </CardBody>
              </Card>
            ))}
          </Track>
          </TrackWrap>
        </Layout>
      </Container>
    </Section>
  );
}
