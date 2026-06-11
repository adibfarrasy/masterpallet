import { useRef } from "react";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy, productCategories, img } from "../src/data";
import Container from "./Container";
import { ArrowLink } from "./Bits";

const Section = styled.section`
  padding: 5.5rem 0;
  background: ${theme.colors.bg};
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  @media (min-width: 900px) {
    grid-template-columns: 17rem 1fr;
    align-items: flex-start;
    gap: 2.5rem;
  }
`;

const Sidebar = styled.div`
  @media (min-width: 900px) {
    position: sticky;
    top: 5rem;
  }
`;

const Heading = styled.h2`
  font-size: clamp(1.75rem, 2.8vw, 2.375rem);
  font-weight: 700;
  line-height: 1.1;
  color: ${theme.colors.ink};
  margin-bottom: 1rem;
`;

const Body = styled.p`
  font-size: 0.9375rem;
  line-height: 1.7;
  color: ${theme.colors.steel};
  margin-bottom: 2rem;
`;

const NavButtons = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1.5rem;
`;

const NavBtn = styled.button`
  width: 2.625rem;
  height: 2.625rem;
  background: ${theme.colors.yellow};
  color: #fff;
  display: grid;
  place-items: center;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.15s ease;
  &:hover {
    background: ${theme.colors.yellowDark};
  }
  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

const Track = styled.div`
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 0.25rem;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const Card = styled.a`
  flex: 0 0 280px;
  display: flex;
  flex-direction: column;
  background: ${theme.colors.offWhite};
  border: 1px solid rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: border-color 0.15s ease;
  &:hover {
    border-color: ${theme.colors.yellow};
  }
`;

const CardArrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8125rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.yellow};
  svg { flex-shrink: 0; }
`;

const Thumb = styled.div`
  height: 224px;
  overflow: hidden;
  background: #e8e8e6;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  ${Card}:hover & img {
    transform: scale(1.05);
  }
`;

const CardBody = styled.div`
  padding: 1rem 1.125rem 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
`;

const CardName = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.ink};
  line-height: 1.25;
`;

const CardDesc = styled.p`
  font-size: 0.9375rem;
  line-height: 1.6;
  color: ${theme.colors.steel};
  flex: 1;
`;

export default function Products() {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  return (
    <Section>
      <Container>
        <Layout>
          <Sidebar>
            <Heading>{copy.productsHeading}</Heading>
            <Body>{copy.productsCaption}</Body>
            <ArrowLink href="/produk">
              {copy.seeAllProducts}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </ArrowLink>
            <NavButtons>
              <NavBtn onClick={() => scroll(-1)} aria-label="Sebelumnya">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </NavBtn>
              <NavBtn onClick={() => scroll(1)} aria-label="Berikutnya">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </NavBtn>
            </NavButtons>
          </Sidebar>

          <Track ref={trackRef}>
            {productCategories.map((c) => (
              <Card key={c.slug} href={`/kategori/${c.slug}`}>
                <Thumb>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(c.img, { w: 440, h: 352 })} alt={c.name} loading="lazy" />
                </Thumb>
                <CardBody>
                  <CardName>{c.name}</CardName>
                  <CardDesc>{c.desc}</CardDesc>
                  <CardArrow>
                    Lihat Semua
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </CardArrow>
                </CardBody>
              </Card>
            ))}
          </Track>
        </Layout>
      </Container>
    </Section>
  );
}
