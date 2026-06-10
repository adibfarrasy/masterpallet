import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { features } from "../src/data";
import Container from "./Container";

const ICONS = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  box: (
    <>
      <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5 7.5 22 12 19l4.5 3-1.5-8.5" />
    </>
  ),
};

const Section = styled.section`
  position: relative;
  background: url('/features-bg.png') center/cover no-repeat;
  color: #fff;
  padding: 3.5rem 0;
  isolation: isolate;
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgba(17, 17, 17, 0.78);
  }
`;
const Heading = styled.h2`
  font-family: ${theme.fontDisplay};
  font-weight: 600;
  text-transform: uppercase;
  line-height: 1.1;
  letter-spacing: 0.07em;
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  color: #fff;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
`;
const Sub = styled.p`
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 2rem;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
`;
const List = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;
const Item = styled.li`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  align-items: start;
`;
const Ring = styled.span`
  flex: none;
  width: 2.25rem;
  height: 2.25rem;
  display: grid;
  place-items: center;
  border: 1.5px solid ${theme.colors.signalRed};
  border-radius: 50%;
  color: ${theme.colors.signalRed};
  svg {
    width: 1rem;
    height: 1rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;
const ITitle = styled.h3`
  font-family: ${theme.fontDisplay};
  font-size: 0.9375rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #fff;
  margin-bottom: 0.2rem;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
`;
const IDesc = styled.p`
  font-size: 0.8125rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.6);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
`;

export default function Features() {
  return (
    <Section>
      <Container>
        <Heading>{features.heading}</Heading>
        <Sub>{features.subheading}</Sub>
        <List>
          {features.items.map((it) => (
            <Item key={it.title}>
              <Ring>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[it.icon]}
                </svg>
              </Ring>
              <div>
                <ITitle>{it.title}</ITitle>
                <IDesc>{it.desc}</IDesc>
              </div>
            </Item>
          ))}
        </List>
      </Container>
    </Section>
  );
}
