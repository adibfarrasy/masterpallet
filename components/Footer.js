import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { company, nav, productCategories, copy } from "../src/data";

const FooterEl = styled.footer`
  background: ${theme.colors.nearBlack};
  color: #fff;
`;

const Grid = styled.div`
  box-sizing: content-box;
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  padding: 5.5rem 5vw;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (min-width: 960px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 3rem;
  }
`;

const ColHeading = styled.h3`
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: #fff;
  margin-bottom: 1.5rem;
`;

const LinkList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const FootLink = styled.a`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  transition: color 0.12s ease;
  &:hover {
    color: ${theme.colors.yellow};
  }
`;

const ColLabel = styled.p`
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.375rem;
`;

const ColBody = styled.p`
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.65;
  margin-bottom: 1.25rem;
`;

const ContactLine = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.6);
  transition: color 0.12s ease;
  margin-bottom: 0.5rem;
  svg {
    color: ${theme.colors.yellow};
    flex-shrink: 0;
  }
  &:hover {
    color: ${theme.colors.yellow};
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1.25rem;
`;

const SocialBtn = styled.a`
  width: 2.25rem;
  height: 2.25rem;
  background: ${theme.colors.yellow};
  color: #fff;
  display: grid;
  place-items: center;
  transition: background 0.15s ease;
  &:hover {
    background: ${theme.colors.yellowDark};
  }
  svg {
    width: 1rem;
    height: 1rem;
  }
`;

const Bottom = styled.div`
  box-sizing: content-box;
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  padding: 1.5rem 5vw;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const BottomLogo = styled.a`
  display: inline-flex;
  align-items: center;
  img {
    height: 28px;
    width: auto;
  }
`;

const Copyright = styled.p`
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.4);
`;

const BottomLinks = styled.div`
  display: flex;
  gap: 1.5rem;
  a {
    font-size: 0.9375rem;
    color: rgba(255, 255, 255, 0.4);
    transition: color 0.12s ease;
    &:hover {
      color: ${theme.colors.yellow};
    }
  }
`;

export default function Footer() {
  return (
    <FooterEl>
      <Grid>
        {/* Company */}
        <div>
          <ColHeading>Perusahaan</ColHeading>
          <LinkList>
            {nav.map((n) => (
              <li key={n.href}>
                <FootLink href={n.href}>{n.label}</FootLink>
              </li>
            ))}
          </LinkList>
        </div>

        {/* Products */}
        <div>
          <ColHeading>Produk</ColHeading>
          <LinkList>
            {productCategories.map((c) => (
              <li key={c.slug}>
                <FootLink href={`/kategori/${c.slug}`}>{c.name}</FootLink>
              </li>
            ))}
          </LinkList>
        </div>

        {/* Locations */}
        <div>
          <ColHeading>Lokasi</ColHeading>
          {company.addresses.map((a) => (
            <div key={a.label} style={{ marginBottom: "1rem" }}>
              <ColLabel>{a.label}</ColLabel>
              <ColBody>{a.body}</ColBody>
            </div>
          ))}
          <ColBody>
            <strong style={{ color: "#fff" }}>Jam Operasional</strong>
            <br />
            {company.businessDays}, {company.businessHours}
          </ColBody>
        </div>

        {/* Connect */}
        <div>
          <ColHeading>Hubungi</ColHeading>
          <ContactLine href={`tel:${company.officePhoneLink}`}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.55 5.55l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {company.officePhoneDisplay}
          </ContactLine>
          <ContactLine href={`tel:${company.mobilePhoneLink}`}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
            {company.mobilePhoneDisplay}
          </ContactLine>
          <ContactLine href={`mailto:${company.email}`}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            {company.email}
          </ContactLine>

          <Socials>
            <SocialBtn href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
            </SocialBtn>
            <SocialBtn href={`mailto:${company.email}`} aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </SocialBtn>
          </Socials>
        </div>
      </Grid>

      <Bottom>
        <BottomLogo href="/" aria-label={company.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={company.logoMinimal} alt={`${company.name} logo`} />
        </BottomLogo>
        <Copyright>© {new Date().getFullYear()} {company.name}. All rights reserved.</Copyright>
        <BottomLinks>
          <a href="/artikel">Artikel</a>
          <a href="/kontak">{copy.contactUs}</a>
        </BottomLinks>
      </Bottom>
    </FooterEl>
  );
}
