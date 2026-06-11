import styled from "@emotion/styled";
import { theme } from "../src/theme";

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: ${theme.colors.yellow};
  color: #fff;
  font-family: ${theme.font};
  font-weight: 800;
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  padding: 0.75rem 1.75rem;
  border: 2px solid ${theme.colors.yellow};
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
  white-space: nowrap;
  &:hover {
    background: ${theme.colors.yellowDark};
    border-color: ${theme.colors.yellowDark};
  }
  @media (min-width: 700px) {
    font-size: 1rem;
    padding: 1.125rem 2.5rem;
  }
`;

export const GhostButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: #fff;
  font-family: ${theme.font};
  font-weight: 800;
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  padding: 0.75rem 1.75rem;
  border: 2px solid #fff;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
  white-space: nowrap;
  &:hover {
    background: #fff;
    color: #111;
  }
  @media (min-width: 700px) {
    font-size: 1rem;
    padding: 1.125rem 2.5rem;
  }
`;

export const Eyebrow = styled.span`
  display: block;
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: ${theme.eyebrowTracking};
  color: ${(p) => (p.onDark ? theme.colors.yellow : theme.colors.charcoal)};
  margin-bottom: 0.75rem;
`;

export const Display = styled.h2`
  font-weight: 700;
  line-height: 1.1;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  color: ${(p) => (p.onDark ? "#fff" : theme.colors.ink)};
`;

export const ArrowLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.yellow};
  transition: gap 0.15s ease;
  svg { flex-shrink: 0; }
  &:hover { gap: 0.7rem; }
`;

export const HazardStripe = styled.div`
  height: ${(p) => p.height || "6px"};
  width: 100%;
  background: ${theme.colors.yellow};
`;
