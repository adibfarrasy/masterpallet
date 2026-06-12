import { useRef } from "react";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy, productCategories, img } from "../src/data";
import Container from "./Container";
import { Button } from "./Bits";

const Section = styled.section`
  padding: 7rem 0;
  background: ${theme.colors.bg};
`;

const Head = styled.div`
  margin-bottom: 3.5rem;
  max-width: 44rem;
`;

const Heading = styled.h2`
  font-size: clamp(1.75rem, 8vw, 3.75rem);
  font-weight: 700;
  line-height: 1.1;
  color: ${theme.colors.ink};
  margin-bottom: 1.25rem;
`;

const Caption = styled.p`
  color: ${theme.colors.steel};
  font-size: 1rem;
  text-wrap: pretty;
  margin-bottom: 2rem;
`;

const CarouselOuter = styled.div`
  position: relative;
`;

const NavBtn = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  width: 2.75rem;
  height: 2.75rem;
  background: ${theme.colors.yellow};
  color: #fff;
  border: none;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.15s ease;
  &:hover {
    background: ${theme.colors.yellowDark};
  }
`;

const TrackClip = styled.div`
  overflow: hidden;
  padding: ${theme.pad};
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  box-sizing: content-box;
`;

const Track = styled.div`
  display: flex;
  width: 100%;
  gap: 1.25rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Card = styled.a`
  flex: 0 0 calc(50% - 0.625rem);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  @media (min-width: 700px) {
    flex: 0 0 calc(33.333% - 0.834rem);
  }
`;

const Thumb = styled.div`
  aspect-ratio: 3 / 4;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  ${Card}:hover & img {
    transform: scale(1.04);
  }
`;

const Body = styled.div`
  padding: 1.25rem 0 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const CardName = styled.h3`
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.3;
  color: ${theme.colors.ink};
  text-transform: uppercase;
  letter-spacing: -0.03em;
  @media (min-width: 700px) {
    font-size: 1.375rem;
  }
`;

const CardDesc = styled.p`
  font-size: 0.8125rem;
  line-height: 1.5;
  color: ${theme.colors.steel};
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  @media (min-width: 700px) {
    font-size: 1.0625rem;
  }
`;

const CardArrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.yellow};
  border-bottom: 1.5px solid ${theme.colors.yellow};
  padding-bottom: 0.125rem;
  align-self: flex-start;
  svg { flex-shrink: 0; }
`;

const More = styled.div`
  text-align: center;
  margin-top: 4rem;
`;

export default function Products() {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: dir * trackRef.current.offsetWidth,
      behavior: "smooth",
    });
  };

  return (
    <Section>
      <Container>
        <Head>
          <Heading>{copy.productsHeading}</Heading>
          <Caption>{copy.productsCaption}</Caption>
          <Button href="/produk">{copy.seeAllProducts}</Button>
        </Head>
      </Container>
      <CarouselOuter>
        <NavBtn style={{ left: 0 }} onClick={() => scroll(-1)} aria-label="Sebelumnya">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </NavBtn>
        <TrackClip>
          <Track ref={trackRef}>
            {productCategories.map((c) => (
              <Card key={c.slug} href={`/kategori/${c.slug}`}>
                <Thumb>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(c.img, { w: 480, h: 640 })} alt={c.name} loading="lazy" />
                </Thumb>
                <Body>
                  <CardName>{c.name}</CardName>
                  <CardDesc>{c.desc}</CardDesc>
                  <CardArrow>
                    Lihat Semua
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </CardArrow>
                </Body>
              </Card>
            ))}
          </Track>
        </TrackClip>
        <NavBtn style={{ right: 0 }} onClick={() => scroll(1)} aria-label="Berikutnya">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </NavBtn>
      </CarouselOuter>
    </Section>
  );
}
