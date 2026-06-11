import dynamic from "next/dynamic";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import Container from "./Container";

const Hero = dynamic(() => import("./Hero"), { ssr: false });

const Section = styled.section`
  padding: 4rem 0 4.5rem;
  scroll-margin-top: 7.5rem;
`;
const Title = styled.h2`
  font-family: ${theme.fontDisplay};
  font-size: 0.8125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.signalRed};
  margin-bottom: 1rem;
`;

export default function Intro() {
  return (
    <Section id="mengapa-kami">
      <Container>
        <Title>Galeri</Title>
        <Hero />
      </Container>
    </Section>
  );
}
