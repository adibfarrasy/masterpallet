import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy } from "../src/data";
import { Button } from "./Bits";

const Section = styled.section`
  display: flex;
  min-height: 520px;
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;

const PhotoSide = styled.div`
  flex: 0 0 50%;
  position: relative;
  overflow: hidden;
  background: ${theme.colors.charcoal};
  min-height: 300px;
  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }
  @media (max-width: 767px) {
    flex: none;
    height: 65vw;
    max-height: 380px;
  }
`;

const TextSide = styled.div`
  flex: 0 0 50%;
  background: ${theme.colors.charcoal};
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6.5rem 5vw;
  @media (min-width: 1440px) {
    padding-left: 5rem;
    padding-right: calc((100vw - 80rem) / 2 + 2.5rem);
  }
  @media (max-width: 767px) {
    padding: 3rem 5vw 3.5rem;
  }
`;

const Eyebrow = styled.p`
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.yellow};
  margin-bottom: 1.25rem;
`;

const Heading = styled.h2`
  font-size: clamp(1.75rem, 8vw, 3.75rem);
  font-weight: 700;
  line-height: 1.1;
  color: #fff;
  margin-bottom: 1.75rem;
`;

const Body = styled.p`
  font-size: 1.125rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.7);
  max-width: 30rem;
  margin-bottom: 3rem;
`;

export default function Features() {
  return (
    <Section>
      <PhotoSide>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/features-bg.png" alt="Master Pallet — Operasi Industri" />
      </PhotoSide>
      <TextSide>
        <Eyebrow>Apa yang Membedakan Kami</Eyebrow>
        <Heading>
          Kualitas Terpercaya untuk Industri Anda
        </Heading>
        <Body>
          {copy.aboutBody}
        </Body>
        <div>
          <Button href="/kontak">Tentang Kami</Button>
        </div>
      </TextSide>
    </Section>
  );
}
