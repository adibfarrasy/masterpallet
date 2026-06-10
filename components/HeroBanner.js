import { useEffect } from "react";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { copy } from "../src/data";
import Container from "./Container";
import { Button } from "./Bits";

// Full-bleed hero — imagery + overlaid headline, CTA, scroll cue.
const Stage = styled.section`
  position: relative;
  /* fill the viewport below the (live-measured) header so the hero's bottom edge
     and scroll cue always sit at the fold, on any screen height */
  min-height: calc(100svh - var(--header-h, 72px));
  display: flex;
  align-items: center;
  color: #fff;
  overflow: hidden;
  isolation: isolate;
`;
const Bg = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image: url(${(p) => p.src});
  background-size: cover;
  background-position: center;
`;
// red→oxide duotone + ink scrim for legibility
const Scrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(189, 32, 46, 0.6) 0%, rgba(140, 22, 32, 0.65) 100%),
    linear-gradient(90deg, rgba(17, 17, 17, 0.55) 0%, rgba(17, 17, 17, 0.15) 55%, rgba(17, 17, 17, 0.05) 100%);
`;
const Inner = styled(Container)`
  width: 100%;
  padding-top: 3rem;
  padding-bottom: 5rem;
`;
const Content = styled.div`
  max-width: 40rem;
`;
const Headline = styled.h1`
  font-family: ${theme.fontDisplay};
  font-weight: 700;
  text-transform: uppercase;
  line-height: 1;
  letter-spacing: 0.04em;
  /* hero headline: ~32px mobile → ~56px desktop */
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin: 0 0 1.5rem;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
`;
const Body = styled.p`
  font-size: 1.0625rem; /* ~17px */
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.88);
  max-width: 34rem;
  margin-bottom: 2rem;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);
`;
const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2.25rem;
`;
const ScrollCue = styled.a`
  position: absolute;
  left: 50%;
  bottom: 1.75rem;
  transform: translateX(-50%);
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: rgba(255, 255, 255, 0.85);
  svg {
    animation: bob 1.6s ease-in-out infinite;
  }
  @keyframes bob {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(5px);
    }
  }
  @media (max-width: 640px) {
    display: none;
  }
`;
export default function HeroBanner() {
  // Measure the header height live → hero fills exactly the space under it on any device.
  useEffect(() => {
    const setH = () => {
      const header = document.querySelector("header");
      document.documentElement.style.setProperty(
        "--header-h",
        `${header ? header.offsetHeight : 72}px`
      );
    };
    setH();
    window.addEventListener("resize", setH);
    return () => window.removeEventListener("resize", setH);
  }, []);

  const handleScroll = (e) => {
    e.preventDefault();
    const el = document.getElementById("mengapa-kami");
    if (!el) return;
    const target = el.getBoundingClientRect().top + window.scrollY;
    const start = window.scrollY;
    const dist = target - start;
    const duration = 700;
    let startTime = null;
    const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const t = Math.min((ts - startTime) / duration, 1);
      window.scrollTo(0, start + dist * ease(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <Stage>
      <Bg src="/hero.png" />
      <Scrim />
      <Inner>
        <Content>
          <Headline>{copy.heroHeading}</Headline>
          <Body>{copy.aboutBody}</Body>
          <Actions>
            <Button href="/produk">{copy.seeAllProducts}</Button>
          </Actions>
        </Content>
      </Inner>
      <ScrollCue href="#mengapa-kami" onClick={handleScroll} aria-label={copy.scrollCue}>
        {copy.scrollCue}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </ScrollCue>
    </Stage>
  );
}
