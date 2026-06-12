import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { company, nav, productCategories, copy } from "../src/data";
import Container from "./Container";

const HEADER_H = 60;

const HeaderEl = styled.header`
  position: sticky;
  z-index: 20;
  top: 0;
  background: ${(p) => (p.inv ? "#fff" : theme.colors.nearBlack)};
  border-bottom: 1px solid ${(p) =>
    p.inv ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.06)"};
  transition: background 0.25s ease, border-color 0.25s ease;
`;

const NavRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  min-height: 3.75rem;
`;

const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  img { height: 34px; width: auto; }
`;

const DesktopNav = styled.nav`
  display: none;
  @media (min-width: 768px) {
    display: flex;
    align-items: center;
  }
`;

const NavItem = styled.div`
  position: relative;
  &:hover > div {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
`;

const NavLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.9375rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  color: ${(p) => (p.inv ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.8)")};
  padding: 0.5rem 0.875rem;
  transition: color 0.12s ease;
  &:hover, &.current {
    color: ${theme.colors.yellow};
  }
`;

/* ── Megamenu ── */
const MegaBackdrop = styled.div`
  display: none;
  @media (min-width: 768px) {
    display: block;
    position: fixed;
    inset: 0;
    top: 3.75rem;
    background: rgba(255,255,255,0.55);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    z-index: 19;
    opacity: ${(p) => (p.open ? 1 : 0)};
    visibility: ${(p) => (p.open ? "visible" : "hidden")};
    pointer-events: ${(p) => (p.open ? "auto" : "none")};
    transition: opacity 0.2s ease, visibility 0.2s ease;
  }
`;

const MegaWrap = styled.div`
  display: none;
  @media (min-width: 768px) {
    display: block;
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(${(p) => (p.open ? "0" : "6px")});
    width: 50rem;
    background: #f8f7f7;
    border: 1px solid rgba(0,0,0,0.08);
    box-shadow: 0 12px 32px rgba(0,0,0,0.12);
    padding: 1.5rem;
    opacity: ${(p) => (p.open ? 1 : 0)};
    visibility: ${(p) => (p.open ? "visible" : "hidden")};
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
    z-index: 21;
  }
`;

const MegaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-bottom: 1.25rem;
`;

const MegaCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
`;

const MegaColThumb = styled.div`
  height: 3.6875rem;
  width: 2.5rem;
  flex-shrink: 0;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: bottom left;
  }
`;

const MegaColLabel = styled.p`
  font-size: 0.8125rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  color: #949494;
  line-height: 1.5;
`;

const MegaColSubItem = styled.a`
  font-size: 1rem;
  font-weight: 500;
  color: ${theme.colors.ink};
  text-transform: capitalize;
  line-height: 1.5;
  transition: color 0.12s ease;
  &:hover { color: ${theme.colors.yellow}; }
`;

const MegaFooter = styled.div`
  border-top: 1px solid rgba(0,0,0,0.2);
  padding-top: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.25rem;
  a {
    font-size: 1rem;
    font-weight: 500;
    color: ${theme.colors.ink};
    text-transform: capitalize;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    &:hover { color: ${theme.colors.yellow}; }
  }
`;

const RightActions = styled.div`
  display: none;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  @media (min-width: 768px) { display: flex; }
`;

const Divider = styled.span`
  width: 1px;
  height: 1.125rem;
  background: ${(p) => (p.inv ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.18)")};
`;

const PhoneLink = styled.a`
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${(p) => (p.inv ? "rgba(0,0,0,0.65)" : "rgba(255,255,255,0.75)")};
  transition: color 0.12s ease;
  &:hover { color: ${theme.colors.yellow}; }
`;

const ContactLink = styled.a`
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${(p) => (p.inv ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.8)")};
  padding: 0.5rem 0;
  transition: color 0.12s ease;
  &:hover { color: ${theme.colors.yellow}; }
`;

const Burger = styled.button`
  padding: 0.75rem;
  margin-right: -0.75rem;
  color: ${(p) => (p.inv ? theme.colors.ink : "#fff")};
  grid-column: 3;
  justify-self: end;
  @media (min-width: 768px) { display: none; }
`;

/* mobile drawer */
const Drawer = styled.section`
  width: 18rem;
  position: fixed;
  z-index: 50;
  top: 0;
  right: 0;
  height: 100vh;
  background: ${theme.colors.nearBlack};
  color: #fff;
  overflow-y: auto;
  padding: 4.5rem 1.5rem 2rem;
  transform: translateX(100%);
  transition: transform 500ms cubic-bezier(0.86, 0, 0.07, 1);
  &[data-open="true"] { transform: translateX(0); }
`;
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(0,0,0,0.6);
  opacity: ${(p) => (p.open ? 1 : 0)};
  visibility: ${(p) => (p.open ? "visible" : "hidden")};
  transition: opacity 0.3s ease;
`;
const Close = styled.button`
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  padding: 0.5rem;
  color: rgba(255,255,255,0.65);
  &:hover { color: ${theme.colors.yellow}; }
`;
const DrawerLink = styled.a`
  display: block;
  padding: 0.75rem 0;
  font-size: 1rem;
  font-weight: 700;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  color: #fff;
  &:hover { color: ${theme.colors.yellow}; }
`;
const DrawerSub = styled.a`
  display: block;
  padding: 0.45rem 0 0.45rem 1rem;
  font-size: 0.8125rem;
  color: rgba(255,255,255,0.55);
  &:hover { color: ${theme.colors.yellow}; }
`;

function isLightBg(el) {
  if (!el) return false;
  // Walk up DOM until we find a non-transparent background
  let node = el;
  while (node && node !== document.body) {
    const bg = window.getComputedStyle(node).backgroundColor;
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") {
      node = node.parentElement;
      continue;
    }
    const m = bg.match(/\d+/g);
    if (!m) return false;
    const [r, g, b] = m.map(Number);
    const luminance = (r * 299 + g * 587 + b * 114) / 1000;
    return luminance > 155;
  }
  return false;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [inv, setInv] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimer = useRef(null);
  const headerRef = useRef(null);
  const { pathname } = useRouter();

  const openMega = () => { clearTimeout(megaTimer.current); setMegaOpen(true); };
  const closeMega = () => { megaTimer.current = setTimeout(() => setMegaOpen(false), 120); };
  const pad = (n) => String(n + 1).padStart(2, "0");

  useEffect(() => {
    const update = () => {
      const x = window.innerWidth / 2;
      const y = HEADER_H + 2;

      // Temporarily hide header so elementFromPoint sees through it
      const hdr = headerRef.current;
      if (!hdr) return;
      hdr.style.visibility = "hidden";
      const el = document.elementFromPoint(x, y);
      hdr.style.visibility = "";

      setInv(isLightBg(el));
    };

    window.addEventListener("scroll", update, { passive: true });
    // Small delay on mount so sections have rendered
    const t = setTimeout(update, 100);
    return () => {
      window.removeEventListener("scroll", update);
      clearTimeout(t);
    };
  }, []);

  return (
    <HeaderEl inv={inv} ref={headerRef}>
      <MegaBackdrop open={megaOpen} onClick={() => setMegaOpen(false)} />
      <Container>
        <NavRow>
          <Logo href="/" aria-label={company.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={company.logoMinimal}
              alt={company.name}
            />
          </Logo>

          <DesktopNav>
            {nav.map((item) => (
              <NavItem
                key={item.href}
                onMouseEnter={item.hasMega ? openMega : undefined}
                onMouseLeave={item.hasMega ? closeMega : undefined}
              >
                <NavLink href={item.href} inv={inv} className={pathname === item.href ? "current" : ""}>
                  {item.label}
                  {item.hasMega && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </NavLink>
              </NavItem>
            ))}
          </DesktopNav>

          <RightActions>
            <PhoneLink href={`tel:${company.mobilePhoneLink}`} inv={inv}>
              {company.mobilePhoneDisplay}
            </PhoneLink>
          </RightActions>

          <Burger inv={inv} type="button" aria-label="Buka menu" onClick={() => setOpen(true)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </Burger>
        </NavRow>
      </Container>

      {/* Megamenu — direct child of HeaderEl so position:absolute is relative to it */}
      <MegaWrap open={megaOpen} onMouseEnter={openMega} onMouseLeave={closeMega}>
        <MegaGrid>
          {productCategories.map((c) => (
            <MegaCol key={c.slug}>
              <MegaColThumb>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={c.name} />
              </MegaColThumb>
              <MegaColLabel>{c.name}</MegaColLabel>
              {c.items?.map((item) => (
                <MegaColSubItem key={item.slug} href={`/produk/${c.slug}/${item.slug}`}>
                  {item.name}
                </MegaColSubItem>
              ))}
            </MegaCol>
          ))}
        </MegaGrid>
        <MegaFooter>
          <a href="/produk">
            Lihat semua produk
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </MegaFooter>
      </MegaWrap>

      <Overlay open={open} onClick={() => setOpen(false)} />
      <Drawer data-open={open} aria-hidden={!open}>
        <Close type="button" aria-label="Tutup menu" onClick={() => setOpen(false)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </Close>
        {nav.map((item) => (
          <div key={item.href}>
            <DrawerLink href={item.href}>{item.label}</DrawerLink>
            {item.hasMega && productCategories.map((c) => (
              <DrawerSub key={c.slug} href={`/kategori/${c.slug}`}>{c.name}</DrawerSub>
            ))}
          </div>
        ))}
      </Drawer>
    </HeaderEl>
  );
}
