import styled from "@emotion/styled";
import { theme } from "../src/theme";
import Container from "./Container";

const Section = styled.section`
  padding: 4rem 0;
  background: ${theme.colors.concrete};
  border-top: 1px solid ${theme.colors.hairline};
  overflow: hidden;
`;
const Label = styled.h2`
  font-family: ${theme.fontDisplay};
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  line-height: 1.1;
  color: ${theme.colors.ink};
  text-align: center;
  margin-bottom: 2.5rem;
`;
const Track = styled.div`
  position: relative;
  display: flex;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%);
`;
const Marquee = styled.div`
  display: flex;
  align-items: center;
  gap: 4rem;
  animation: scroll 24s linear infinite;
  flex-shrink: 0;
  min-width: max-content;
  @keyframes scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
`;
const LogoWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.35;
  transition: opacity 0.2s ease;
  &:hover { opacity: 0.7; }
  svg {
    height: 3rem;
    width: auto;
    fill: ${theme.colors.ink};
  }
`;

const LOGOS = [
  { key: "jne", label: "JNE", shape: "rect" },
  { key: "tiki", label: "TIKI", shape: "pill" },
  { key: "indofood", label: "IF", shape: "hex" },
  { key: "astra", label: "ASTRA", shape: "rect" },
  { key: "unilever", label: "UL", shape: "circle" },
  { key: "pos", label: "POS", shape: "diamond" },
  { key: "sicepat", label: "SCP", shape: "rect" },
  { key: "lazada", label: "LZD", shape: "pill" },
];

function LogoMark({ label, shape }) {
  if (shape === "circle") return (
    <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
      <circle cx="40" cy="30" r="26"/>
      <text x="40" y="38" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">{label}</text>
    </svg>
  );
  if (shape === "pill") return (
    <svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="8" width="92" height="44" rx="22"/>
      <text x="50" y="36" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">{label}</text>
    </svg>
  );
  if (shape === "hex") return (
    <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,4 72,22 72,58 40,56 8,38 8,22"/>
      <text x="40" y="36" textAnchor="middle" fontSize="16" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">{label}</text>
    </svg>
  );
  if (shape === "diamond") return (
    <svg viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
      <polygon points="40,4 76,30 40,56 4,30"/>
      <text x="40" y="35" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">{label}</text>
    </svg>
  );
  return (
    <svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="8" width="92" height="44" rx="6"/>
      <text x="50" y="36" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff" fontFamily="Arial,sans-serif">{label}</text>
    </svg>
  );
}

export default function TrustBar() {
  const items = [...LOGOS, ...LOGOS]; // duplicate for seamless loop
  return (
    <Section>
      <Container>
        <Label>Dipercaya oleh partner industri</Label>
      </Container>
      <Track>
        <Marquee>
          {items.map((l, i) => (
            <LogoWrap key={`${l.key}-${i}`}>
              <LogoMark label={l.label} shape={l.shape} />
            </LogoWrap>
          ))}
        </Marquee>
      </Track>
    </Section>
  );
}
