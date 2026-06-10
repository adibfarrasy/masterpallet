import styled from "@emotion/styled";
import { theme } from "../src/theme";

/* 45° red/black caution-tape divider — the system's one industrial signature */
export const HazardStripe = styled.div`
  height: ${(p) => p.height || "8px"};
  width: 100%;
  background: ${theme.hazard};
`;

/* UPPERCASE label preceded by a short red rule */
export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: ${theme.eyebrowTracking};
  color: ${(p) => (p.onDark ? "#fff" : theme.colors.signalRed)};
  &::before {
    content: "";
    width: 1.5rem;
    height: 2px;
    background: ${(p) => (p.onDark ? "#fff" : theme.colors.signalRed)};
  }
`;

/* Heavy uppercase display heading */
export const Display = styled.h2`
  font-family: ${theme.fontDisplay};
  font-weight: 600;
  text-transform: uppercase;
  line-height: 1.1;
  letter-spacing: 0.07em;
  /* restrained section heading: ~28px mobile → ~40px desktop */
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  color: ${(p) => (p.onDark ? "#fff" : theme.colors.ink)};
`;

/* Red filled CTA — squared, uppercase */
export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: ${theme.colors.signalRed};
  color: #fff;
  font-family: ${theme.fontDisplay};
  font-weight: 600;
  font-size: 0.9375rem; /* 15px */
  text-transform: uppercase;
  letter-spacing: 0.07em;
  padding: 0.875rem 1.75rem;
  border-radius: ${theme.radiusButton};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
  transition: background 0.16s ease, transform 0.16s ease, box-shadow 0.16s ease;
  &:hover {
    background: ${theme.colors.ember};
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
  }
`;

/* Transparent CTA with white outline — for red/photographic backgrounds */
export const GhostButton = styled(Button)`
  background: transparent;
  border: 2px solid #fff;
  padding: 0.75rem 1.625rem;
  &:hover {
    background: #fff;
    color: ${theme.colors.ink};
    transform: translateY(-2px);
  }
`;

/* Inline text link with arrow, reds on hover */
export const ArrowLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${theme.colors.signalRed};
  transition: gap 0.18s ease;
  &:hover {
    gap: 0.85rem;
  }
`;
