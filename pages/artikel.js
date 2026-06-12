import Head from "next/head";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { articles, img, company } from "../src/data";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Container from "../components/Container";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const ID_MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const fmt = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${parseInt(d, 10)} ${ID_MONTHS[parseInt(m, 10) - 1]} ${y}`;
};

const Page = styled.main`
  padding: 7rem 0;
  background: ${theme.colors.bg};
`;

const Head2 = styled.div`
  margin-bottom: 3.5rem;
  max-width: 44rem;
`;

const Heading = styled.h1`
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
`;

const Grid = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: 1fr;
  @media (min-width: 700px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const Card = styled.a`
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: border-color 0.15s ease;
  &:hover {
    border-color: ${theme.colors.yellow};
  }
`;

const Thumb = styled.div`
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${theme.colors.offWhite};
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
  padding: 1.75rem 1.5rem 2rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
`;

const DateTag = styled.span`
  font-size: 0.8125rem;
  font-weight: 800;
  color: ${theme.colors.charcoal};
  text-transform: uppercase;
  letter-spacing: -0.04em;
`;

const Title = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.4;
  color: ${theme.colors.ink};
  flex: 1;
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

const TITLE = "Artikel | Master Pallet";
const DESC = "Dapatkan informasi terupdate seputar dunia logistik dan ekspedisi untuk kemajuan Industri Anda";

export default function ArtikelPage() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${company.ogImage}?auto=format&fit=max&w=1200`} />
      </Head>

      <Header />
      <Page>
        <Container>
          <Head2>
            <Heading>Artikel Kami</Heading>
            <Caption>Dapatkan informasi terupdate seputar dunia logistik dan ekspedisi untuk kemajuan Industri Anda</Caption>
          </Head2>
          <Grid>
            {articles.map((a) => (
              <Card key={a.slug} href={`/artikel/${a.slug}`}>
                <Thumb>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img(a.img, { w: 480, h: 300 })} alt={a.title} loading="lazy" />
                </Thumb>
                <Body>
                  <DateTag>{fmt(a.date)}</DateTag>
                  <Title>{a.title}</Title>
                  <CardArrow>
                    Baca Selengkapnya
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </CardArrow>
                </Body>
              </Card>
            ))}
          </Grid>
        </Container>
      </Page>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
