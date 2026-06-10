import { useState } from "react";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { company, nav, productCategories, copy } from "../src/data";
import Container from "./Container";
import { Button } from "./Bits";

/* ---- sticky main header ---- */
const HeaderEl = styled.header`
  position: sticky;
  z-index: 20;
  top: 0;
  background: #fff;
  box-shadow: 0 1px 0 ${theme.colors.border};
`;
const NavRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4.5rem;
`;
const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  img {
    height: 44px;
    width: auto;
  }
`;
const DesktopNav = styled.nav`
  display: none;
  @media (min-width: 768px) {
    display: flex;
    align-items: center;
    gap: 1.75rem;
  }
`;
const NavItem = styled.div`
  position: relative;
  &:hover > div {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
  }
`;
const NavLink = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: ${theme.fontDisplay};
  text-transform: uppercase;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  color: ${theme.colors.ink};
  padding: 0.25rem 0;
  transition: color 0.12s ease-in-out;
  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -0.35rem;
    height: 2px;
    width: 100%;
    background: ${theme.colors.signalRed};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.18s ease-in-out;
  }
  &:hover,
  &.current {
    color: ${theme.colors.signalRed};
  }
  &:hover::after,
  &.current::after {
    transform: scaleX(1);
  }
`;
const NavCta = styled(Button)`
  display: none;
  font-family: ${theme.fontDisplay};
  font-weight: 600;
  letter-spacing: 0.1em;
  @media (min-width: 768px) {
    display: inline-flex;
    padding: 0.7rem 1.4rem;
  }
`;
const Mega = styled.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translate(-50%, 6px);
  margin-top: 0.25rem;
  background: #fff;
  border-radius: 0.5rem;
  box-shadow: 0 12px 40px ${theme.colors.cardShadow}, 0 2px 8px ${theme.colors.border};
  padding: 0.5rem;
  min-width: 15rem;
  opacity: 0;
  visibility: hidden;
  transition: all 0.18s ease-in-out;
  a {
    display: block;
    padding: 0.6rem 0.9rem;
    font-size: 0.85rem;
    font-weight: 600;
    color: ${theme.colors.text};
    border-radius: 0.375rem;
    &:hover {
      background: ${theme.colors.bgAlt};
      color: ${theme.colors.primary};
    }
  }
`;
const Burger = styled.button`
  padding: 0.75rem;
  margin-right: -0.75rem;
  color: ${theme.colors.text};
  @media (min-width: 768px) {
    display: none;
  }
`;

/* ---- slide-in mobile menu ---- */
const Drawer = styled.section`
  width: 18rem;
  position: fixed;
  z-index: 50;
  top: 0;
  right: 0;
  height: 100vh;
  background: ${theme.colors.dark};
  color: #fff;
  overflow-y: auto;
  padding: 4.5rem 1.5rem 2rem;
  transform: translateX(100%);
  transition: transform 550ms cubic-bezier(0.86, 0, 0.07, 1);
  &[data-open="true"] {
    transform: translateX(0);
  }
`;
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(0, 0, 0, 0.5);
  opacity: ${(p) => (p.open ? 1 : 0)};
  visibility: ${(p) => (p.open ? "visible" : "hidden")};
  transition: opacity 0.3s ease;
`;
const Close = styled.button`
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  padding: 0.5rem;
  color: #fff;
  opacity: 0.7;
  &:hover {
    opacity: 1;
  }
`;
const DrawerLink = styled.a`
  display: block;
  padding: 0.75rem 0;
  font-family: ${theme.fontDisplay};
  font-size: 1.125rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  &:hover {
    color: ${theme.colors.primaryLight};
  }
`;
const DrawerSub = styled.a`
  display: block;
  padding: 0.5rem 0 0.5rem 1rem;
  font-size: 0.85rem;
  opacity: 0.75;
  &:hover {
    opacity: 1;
    color: ${theme.colors.primaryLight};
  }
`;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <HeaderEl>
      <Container>
        <NavRow>
          <Logo href="/" aria-label={company.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={company.logo} alt={`${company.name}, ${company.tagline}`} />
          </Logo>

          <DesktopNav>
            {nav
              .filter((item) => item.href !== "/kontak")
              .map((item) => (
              <NavItem key={item.href}>
                <NavLink href={item.href} className={item.href === "/" ? "current" : ""}>
                  {item.label}
                  {item.hasMega && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </NavLink>
                {item.hasMega && (
                  <Mega>
                    {productCategories.map((c) => (
                      <a key={c.slug} href={`/kategori/${c.slug}`}>
                        {c.name}
                      </a>
                    ))}
                  </Mega>
                )}
              </NavItem>
            ))}
            <NavCta href="/kontak">{copy.contactUs}</NavCta>
          </DesktopNav>

          <Burger type="button" aria-label="Buka menu" onClick={() => setOpen(true)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </Burger>
        </NavRow>
      </Container>

      <Overlay open={open} onClick={() => setOpen(false)} />
      <Drawer data-open={open} aria-hidden={!open}>
        <Close type="button" aria-label="Tutup menu" onClick={() => setOpen(false)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </Close>
        {nav.map((item) => (
          <div key={item.href}>
            <DrawerLink href={item.href}>{item.label}</DrawerLink>
            {item.hasMega &&
              productCategories.map((c) => (
                <DrawerSub key={c.slug} href={`/kategori/${c.slug}`}>
                  {c.name}
                </DrawerSub>
              ))}
          </div>
        ))}
      </Drawer>
    </HeaderEl>
  );
}
