import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy, productCategories, img } from "../src/data";
import Container from "./Container";
import { Display, Button } from "./Bits";

const Section = styled.section`
  padding: 5rem 0;
  background: ${theme.colors.concrete};
`;
const Head = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
`;
const HeadText = styled.div`
  max-width: 40rem;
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
  grid-template-columns: repeat(2, 1fr);
  @media (min-width: 700px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
const Card = styled.a`
  position: relative;
  display: block;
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
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: ${theme.colors.concrete};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.45s ease;
  }
`;
const Body = styled.div`
  padding: 1.1rem 1.25rem 1.4rem;
  background: #fff;
`;
const Num = styled.span`
  display: block;
  font-size: 0.875rem;
  font-weight: 800;
  color: ${theme.colors.signalRed};
  letter-spacing: 0.04em;
  margin-bottom: 0.3rem;
`;
const Name = styled.h3`
  font-family: ${theme.fontDisplay};
  font-size: 1.25rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: ${theme.colors.ink};
  transition: color 0.18s ease;
`;

const pad = (n) => String(n + 1).padStart(2, "0");

export default function Products() {
  return (
    <Section>
      <Container>
        <Head>
          <HeadText>
            <Heading>{copy.productsHeading}</Heading>
            <Caption>{copy.productsCaption}</Caption>
          </HeadText>
          <Button href="/produk">{copy.seeAllProducts}</Button>
        </Head>
        <Grid>
          {productCategories.map((c, i) => (
            <Card key={c.slug} href={`/kategori/${c.slug}`}>
              <Thumb>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img(c.img, { w: 480, h: 600 })} alt={c.name} loading="lazy" />
              </Thumb>
              <Body>
                <Num>{pad(i)}</Num>
                <Name>{c.name}</Name>
              </Body>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
