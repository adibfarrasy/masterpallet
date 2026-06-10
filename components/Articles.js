import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy, articles, img } from "../src/data";
import Container from "./Container";
import { Display, ArrowLink } from "./Bits";

const Section = styled.section`
  padding: 5rem 0;
`;
const Head = styled.div`
  margin-bottom: 2.5rem;
  max-width: 44rem;
`;
const Heading = styled(Display)`
  margin: 1rem 0 0.75rem;
`;
const Caption = styled.p`
  color: ${theme.colors.steel};
  font-size: 1rem;
`;
const Grid = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;
  @media (min-width: 700px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
const Card = styled.a`
  display: flex;
  flex-direction: column;
  border-radius: ${theme.radius};
  overflow: hidden;
  background: #fff;
  border: 1px solid ${theme.colors.hairline};
  transition: border-color 0.18s ease;
  &:hover {
    border-color: ${theme.colors.signalRed};
  }
  &:hover h3 {
    color: ${theme.colors.signalRed};
  }
`;
const Thumb = styled.div`
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${theme.colors.concrete};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
`;
const Body = styled.div`
  padding: 1.25rem 1.35rem 1.6rem;
`;
const DateTag = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  color: ${theme.colors.signalRed};
  text-transform: uppercase;
  letter-spacing: ${theme.eyebrowTracking};
`;
const Title = styled.h3`
  margin-top: 0.6rem;
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.4;
  color: ${theme.colors.ink};
  transition: color 0.18s ease;
`;
const More = styled.div`
  text-align: center;
  margin-top: 2.75rem;
`;

const ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const fmt = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${parseInt(d, 10)} ${ID[parseInt(m, 10) - 1]} ${y}`;
};

export default function Articles() {
  return (
    <Section>
      <Container>
        <Head>
          <Heading>{copy.articlesHeading}</Heading>
          <Caption>{copy.articlesCaption}</Caption>
        </Head>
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
              </Body>
            </Card>
          ))}
        </Grid>
        <More>
          <ArrowLink href="/artikel">
            {copy.seeAllArticles}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </ArrowLink>
        </More>
      </Container>
    </Section>
  );
}
