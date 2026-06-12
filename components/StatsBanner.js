import styled from "@emotion/styled";
import { theme } from "../src/theme";

const Section = styled.section`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 6.5rem 0;
`;

const Bg = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 40%;
  }
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgba(17, 17, 17, 0.78);
`;

const Inner = styled.div`
  box-sizing: content-box;
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  padding: ${theme.pad};
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const Card = styled.div`
  background: rgba(30, 30, 30, 0.9);
  padding: 3rem 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Icon = styled.div`
  color: ${theme.colors.yellow};
  svg {
    width: 2.25rem;
    height: 2.25rem;
  }
`;

const Stat = styled.p`
  font-size: clamp(2.25rem, 4vw, 3.25rem);
  font-weight: 800;
  color: #fff;
  line-height: 1;
`;

const Label = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.65);
  line-height: 1.5;
`;

const STATS = [
  {
    stat: "9+",
    label: "Workshop produksi di Jawa Barat dan Jawa Tengah.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
  },
  {
    stat: "30K+",
    label: "Pcs pallet diproduksi setiap bulannya.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
        <path d="M3 8l9 5 9-5" />
        <path d="M12 13v8" />
      </svg>
    ),
  },
  {
    stat: "15+",
    label: "Tahun pengalaman dan komitmen di industri pengemasan.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="5" />
        <path d="M9 13.5 7.5 22 12 19l4.5 3-1.5-8.5" />
      </svg>
    ),
  },
];

export default function StatsBanner() {
  return (
    <Section>
      <Bg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero.png" alt="" aria-hidden="true" />
      </Bg>
      <Scrim />
      <Inner>
        {STATS.map((s) => (
          <Card key={s.stat}>
            <Icon>{s.icon}</Icon>
            <Stat>{s.stat}</Stat>
            <Label>{s.label}</Label>
          </Card>
        ))}
      </Inner>
    </Section>
  );
}
