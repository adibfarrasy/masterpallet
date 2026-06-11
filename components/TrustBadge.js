import styled from "@emotion/styled";
import { theme } from "../src/theme";
import Container from "./Container";

const Section = styled.section`
  padding: 4.5rem 0;
  background: ${theme.colors.bg};
  border-top: 1px solid ${theme.colors.hairline};
  border-bottom: 1px solid ${theme.colors.hairline};
  overflow: hidden;
`;

const Label = styled.p`
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.muted};
  text-align: center;
  margin-bottom: 3rem;
`;

const Track = styled.div`
  position: relative;
  display: flex;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
`;

const Marquee = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
  animation: scroll 35s linear infinite;
  flex-shrink: 0;
  min-width: max-content;
  @keyframes scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
`;

const LogoBox = styled.div`
  width: 280px;
  height: 104px;
  border: 1.5px solid ${theme.colors.steel};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  opacity: 0.3;
  transition: opacity 0.2s ease;
  &:hover { opacity: 0.6; }
  font-size: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.steel};
  white-space: nowrap;
  padding: 0 1.5rem;
`;

const LOGOS = [
  "JNE Express", "TIKI", "Indofood", "Astra Group",
  "Unilever", "Pos Indonesia", "SiCepat", "Lazada",
  "Shopee", "Tokopedia", "Wahana", "J&T Express",
];

export default function TrustBadge() {
  const items = [...LOGOS, ...LOGOS];
  return (
    <Section>
      <Container>
        <Label>Dipercaya oleh mitra industri terkemuka</Label>
      </Container>
      <Track>
        <Marquee>
          {items.map((name, i) => (
            <LogoBox key={`${name}-${i}`}>{name}</LogoBox>
          ))}
        </Marquee>
      </Track>
    </Section>
  );
}
