import Head from "next/head";
import styled from "@emotion/styled";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import Container from "../components/Container";
import { Button } from "../components/Bits";
import { company, productCategories } from "../src/data";
import { theme } from "../src/theme";

const TITLE = "Hubungi Kami | Master Pallet";
const DESC = "Hubungi tim Master Pallet untuk konsultasi kebutuhan pallet plastik dan pallet kayu Anda.";

/* ── Page layout ── */
const Main = styled.main`
  background: ${theme.colors.bg};
`;

const Hero = styled.section`
  background: ${theme.colors.charcoal};
  background-image: url('/line-01.svg');
  background-size: 36px 36px;
  padding: 6rem 0 5rem;
`;

const HeroInner = styled(Container)``;

const Eyebrow = styled.p`
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.yellow};
  margin-bottom: 1rem;
`;

const Headline = styled.h1`
  font-size: clamp(2.5rem, 4vw, 3.75rem);
  font-weight: 700;
  line-height: 1.1;
  color: #fff;
  margin-bottom: 1.25rem;
`;

const SubText = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.65);
  max-width: 36rem;
`;

/* ── Main content ── */
const Body = styled.section`
  padding: 6rem 0 7rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  @media (min-width: 860px) {
    grid-template-columns: 1fr 1.6fr;
    gap: 5rem;
    align-items: start;
  }
`;

/* ── Contact info column ── */
const InfoCol = styled.div``;

const InfoBlock = styled.div`
  margin-bottom: 2.5rem;
`;

const InfoLabel = styled.p`
  font-size: 0.8125rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.muted};
  margin-bottom: 0.75rem;
`;

const InfoText = styled.p`
  font-size: 1rem;
  line-height: 1.65;
  color: ${theme.colors.ink};
`;

const InfoLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  color: ${theme.colors.ink};
  margin-bottom: 0.5rem;
  transition: color 0.12s ease;
  svg { color: ${theme.colors.yellow}; flex-shrink: 0; }
  &:hover { color: ${theme.colors.yellow}; }
`;

const MapWrap = styled.div`
  margin-top: 2.5rem;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${theme.colors.offWhite};
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`;

/* ── Form column ── */
const FormCard = styled.div`
  background: #fff;
  border: 1px solid ${theme.colors.hairline};
  padding: 2.5rem 2.5rem 3rem;
`;

const FormTitle = styled.h2`
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 700;
  color: ${theme.colors.ink};
  margin-bottom: 2rem;
  line-height: 1.15;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 1.5rem;
  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.75rem;
  &.full { grid-column: 1 / -1; }
`;

const Label = styled.label`
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${theme.colors.steel};
  margin-bottom: 0.4rem;
`;

const inputBase = `
  font-family: ${theme.font};
  font-size: 1rem;
  color: ${theme.colors.ink};
  border: none;
  border-bottom: 1.5px solid rgba(0,0,0,0.18);
  padding: 0.625rem 0;
  background: transparent;
  outline: none;
  width: 100%;
  transition: border-color 0.15s ease;
  letter-spacing: -0.04em;
  &::placeholder { color: ${theme.colors.muted}; }
  &:focus { border-color: ${theme.colors.ink}; }
`;

const Input = styled.input`${inputBase}`;
const Textarea = styled.textarea`
  ${inputBase}
  min-height: 7rem;
  resize: none;
`;
const Select = styled.select`
  ${inputBase}
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 7L11 1' stroke='%23666' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0 center;
  padding-right: 1.25rem;
`;

const DimGroup = styled.div`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0 1.5rem;
  margin-bottom: 1.75rem;
`;

const DimLabel = styled.p`
  grid-column: 1 / -1;
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${theme.colors.steel};
  margin-bottom: 0.4rem;
`;

const FormFooter = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
`;

export default function Kontak() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />

      <Main>
        {/* Hero */}
        <Hero>
          <HeroInner>
            <Eyebrow>Kontak Kami</Eyebrow>
            <Headline>Ada yang bisa kami bantu?</Headline>
            <SubText>
              Silakan hubungi kami lewat informasi kontak di bawah, atau dengan mengisi formulir — tim kami siap membantu Anda.
            </SubText>
          </HeroInner>
        </Hero>

        {/* Body */}
        <Body>
          <Container>
            <Grid>
              {/* Left: contact info */}
              <InfoCol>
                <InfoBlock>
                  <InfoLabel>Telepon</InfoLabel>
                  <InfoLink href={`tel:${company.officePhoneLink}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.55 5.55l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    {company.officePhoneDisplay}
                  </InfoLink>
                  <InfoLink href={`tel:${company.mobilePhoneLink}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                    {company.mobilePhoneDisplay}
                  </InfoLink>
                </InfoBlock>

                <InfoBlock>
                  <InfoLabel>Email</InfoLabel>
                  <InfoLink href={`mailto:${company.email}`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    {company.email}
                  </InfoLink>
                </InfoBlock>

                <InfoBlock>
                  <InfoLabel>Jam Operasional</InfoLabel>
                  <InfoText>{company.businessDays}, {company.businessHours}</InfoText>
                </InfoBlock>

                {company.addresses.map((a) => (
                  <InfoBlock key={a.label}>
                    <InfoLabel>{a.label}</InfoLabel>
                    <InfoText>{a.body}</InfoText>
                  </InfoBlock>
                ))}

                <MapWrap>
                  <iframe
                    src={company.mapsEmbed}
                    title="Master Pallet — Lokasi"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </MapWrap>
              </InfoCol>

              {/* Right: form */}
              <FormCard>
                <FormTitle>Diskusikan Kebutuhan Anda</FormTitle>
                <FormGrid as="form" onSubmit={(e) => e.preventDefault()}>
                  <Field>
                    <Label htmlFor="name">Nama *</Label>
                    <Input id="name" type="text" placeholder="Nama lengkap" required />
                  </Field>
                  <Field>
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="Email" required />
                  </Field>
                  <Field className="full">
                    <Label htmlFor="phone">Nomor Telepon *</Label>
                    <Input id="phone" type="tel" placeholder="Nomor telepon / WhatsApp" required />
                  </Field>
                  <Field className="full">
                    <Label htmlFor="product">Produk yang Diminati</Label>
                    <Select id="product" defaultValue="">
                      <option value="" disabled>Pilih produk…</option>
                      {productCategories.map((c) => (
                        <option key={c.slug} value={c.slug}>{c.name}</option>
                      ))}
                    </Select>
                  </Field>
                  <DimGroup>
                    <DimLabel>Ukuran (opsional, dalam cm)</DimLabel>
                    <Field style={{ marginBottom: 0 }}>
                      <Label htmlFor="dim-p">Panjang</Label>
                      <Input id="dim-p" type="number" placeholder="cm" />
                    </Field>
                    <Field style={{ marginBottom: 0 }}>
                      <Label htmlFor="dim-l">Lebar</Label>
                      <Input id="dim-l" type="number" placeholder="cm" />
                    </Field>
                    <Field style={{ marginBottom: 0 }}>
                      <Label htmlFor="dim-t">Tinggi</Label>
                      <Input id="dim-t" type="number" placeholder="cm" />
                    </Field>
                  </DimGroup>
                  <Field className="full">
                    <Label htmlFor="message">Pesan *</Label>
                    <Textarea id="message" placeholder="Ceritakan kebutuhan Anda…" required rows={5} />
                  </Field>
                  <FormFooter>
                    <Button as="button" type="submit">Kirim Pesan</Button>
                  </FormFooter>
                </FormGrid>
              </FormCard>
            </Grid>
          </Container>
        </Body>
      </Main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
