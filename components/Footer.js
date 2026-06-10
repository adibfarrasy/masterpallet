import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { company, nav, copy } from "../src/data";

const FooterEl = styled.footer`
  background: ${theme.colors.footer};
  color: ${theme.colors.light};
  padding: 0 0 4rem;
`;
const Inner = styled.div`
  box-sizing: content-box;
  max-width: ${theme.maxWidth};
  margin: 0 auto;
  padding: ${theme.pad};
  padding-top: 3.5rem;
  display: grid;
  gap: 2.5rem;
  grid-template-columns: 1fr;
  @media (min-width: 640px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (min-width: 960px) {
    grid-template-columns: 0.9fr 1.1fr 1fr 1.25fr;
    gap: 3rem;
  }
`;

/* brand + nav */
const Brand = styled.div`
  img {
    height: 40px;
    width: auto;
    margin-bottom: 1.5rem;
  }
`;
const NavList = styled.nav`
  display: flex;
  flex-direction: column;
`;
const NavLink = styled.a`
  display: block;
  padding: 0.6rem 0;
  font-family: ${theme.fontDisplay};
  text-transform: uppercase;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  color: ${theme.colors.light};
  transition: color 0.12s ease-in-out;
  &:hover {
    color: ${theme.colors.primaryLight};
  }
`;

/* address */
const Block = styled.div`
  margin-bottom: 1.25rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  strong {
    display: block;
    color: #fff;
    font-weight: 700;
    margin-bottom: 0.25rem;
  }
`;

/* contact */
const ContactLine = styled.a`
  display: block;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 0.5rem;
  transition: color 0.12s ease-in-out;
  &:hover {
    color: ${theme.colors.primaryLight};
  }
  span {
    color: #fff;
    font-weight: 700;
  }
`;
const ContactBtn = styled.a`
  display: inline-block;
  margin-top: 0.75rem;
  background: ${theme.colors.primary};
  border-radius: 99px;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  padding: 0.6rem 1.25rem 0.7rem;
  transition: background 0.16s ease;
  &:hover {
    background: ${theme.colors.primaryLight};
  }
`;

/* map */
const MapCard = styled.div`
  background: #fff;
  padding: 0.5rem;
  border: 1px solid #eee;
  border-radius: 0.375rem;
  box-shadow: 0 1.25rem 2.5rem -1.25rem rgba(126, 128, 125, 0.64);
`;
const MapFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    border-radius: 0.25rem;
  }
`;

export default function Footer() {
  return (
    <FooterEl>
      <Inner>
        <Brand>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={company.logoMinimal} alt={`${company.name} logo`} />
          <NavList>
            {nav.map((n) => (
              <NavLink key={n.href} href={n.href}>
                {n.label}
              </NavLink>
            ))}
          </NavList>
        </Brand>

        <div>
          {company.addresses.map((a) => (
            <Block key={a.label}>
              <strong>{a.label}</strong>
              {a.body}
            </Block>
          ))}
          <Block>
            <strong>Jam Operasional</strong>
            {company.businessDays}, {company.businessHours}
          </Block>
        </div>

        <div>
          <ContactLine as="a" href={`mailto:${company.email}`}>
            <span>Email:</span> {company.email}
          </ContactLine>
          <ContactLine href={`tel:${company.officePhoneLink}`}>
            <span>Telp:</span> {company.officePhoneDisplay}
          </ContactLine>
          <ContactLine href={`tel:${company.mobilePhoneLink}`}>
            <span>HP:</span> {company.mobilePhoneDisplay}
          </ContactLine>
          <ContactBtn href="/kontak">{copy.contactUs}</ContactBtn>
        </div>

        <MapCard>
          <MapFrame>
            <iframe
              src={company.mapsEmbed}
              title={`Lokasi ${company.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </MapFrame>
        </MapCard>
      </Inner>
    </FooterEl>
  );
}
