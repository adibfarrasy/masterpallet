import styled from "@emotion/styled";
import { theme } from "../src/theme";
import { company } from "../src/data";
import Container from "./Container";
import { Button } from "./Bits";

const Wrap = styled.section`
  background: ${theme.colors.bg};
`;

const Inner = styled(Container)`
  padding-top: 7rem;
  padding-bottom: 7rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3.5rem;
  @media (min-width: 800px) {
    grid-template-columns: 1fr 1.5fr;
    align-items: start;
    gap: 5rem;
  }
`;

const LeftCol = styled.div``;

const Eyebrow = styled.p`
  font-size: 0.875rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${theme.colors.charcoal};
  margin-bottom: 1.25rem;
`;

const Heading = styled.h2`
  font-size: clamp(0.875rem, 4vw, 1.875rem);
  font-weight: 700;
  line-height: 1.15;
  color: ${theme.colors.ink};
  margin-bottom: 1.5rem;
`;

const Body = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: ${theme.colors.steel};
  margin-bottom: 2.5rem;
`;

const ContactLines = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const ContactLine = styled.a`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-size: 0.9375rem;
  color: ${theme.colors.ink};
  transition: color 0.12s ease;
  svg {
    color: ${theme.colors.yellow};
    flex-shrink: 0;
  }
  &:hover {
    color: ${theme.colors.charcoal};
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 1.25rem;
  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

const FieldWrap = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
  &.full {
    grid-column: 1 / -1;
  }
`;

const Label = styled.label`
  font-size: 0.8125rem;
  font-weight: 700;
  color: ${theme.colors.steel};
  margin-bottom: 0.375rem;
  display: none;
`;

const Input = styled.input`
  font-family: ${theme.font};
  font-size: 0.9375rem;
  color: ${theme.colors.ink};
  border: none;
  border-bottom: 1.5px solid rgba(0, 0, 0, 0.18);
  padding: 0.625rem 0;
  background: transparent;
  outline: none;
  width: 100%;
  transition: border-color 0.15s ease;
  &::placeholder {
    color: ${theme.colors.muted};
  }
  &:focus {
    border-color: ${theme.colors.ink};
  }
`;

const Textarea = styled.textarea`
  font-family: ${theme.font};
  font-size: 0.9375rem;
  color: ${theme.colors.ink};
  border: none;
  border-bottom: 1.5px solid rgba(0, 0, 0, 0.18);
  padding: 0.625rem 0;
  background: transparent;
  outline: none;
  width: 100%;
  min-height: 7rem;
  resize: none;
  transition: border-color 0.15s ease;
  &::placeholder {
    color: ${theme.colors.muted};
  }
  &:focus {
    border-color: ${theme.colors.ink};
  }
`;

const FormFooter = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  margin-top: 0.5rem;
`;

export default function ContactForm() {
  return (
    <Wrap id="kontak-form">
        <Inner>
          <Grid>
            <LeftCol>
              <Eyebrow>Kontak Kami</Eyebrow>
              <Heading>
                Diskusikan Kebutuhan Anda Bersama Tim Kami
              </Heading>
              <Body>
                Hubungi atau kirim pesan untuk mengetahui lebih lanjut tentang
                produk dan layanan kami. Kami siap membantu Anda.
              </Body>
              <ContactLines>
                <ContactLine href={`tel:${company.mobilePhoneLink}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 5.55 5.55l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {company.mobilePhoneDisplay}
                </ContactLine>
                <ContactLine href={`mailto:${company.email}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {company.email}
                </ContactLine>
              </ContactLines>
            </LeftCol>

            <Form onSubmit={(e) => e.preventDefault()}>
              <FieldWrap>
                <Label htmlFor="fname">Nama Depan</Label>
                <Input id="fname" type="text" placeholder="Nama Depan" />
              </FieldWrap>
              <FieldWrap>
                <Label htmlFor="lname">Nama Belakang</Label>
                <Input id="lname" type="text" placeholder="Nama Belakang" />
              </FieldWrap>
              <FieldWrap>
                <Label htmlFor="company">Nama Perusahaan</Label>
                <Input id="company" type="text" placeholder="Nama Perusahaan" />
              </FieldWrap>
              <FieldWrap>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Email" />
              </FieldWrap>
              <FieldWrap className="full">
                <Label htmlFor="message">Pesan</Label>
                <Textarea id="message" placeholder="Pesan" rows={4} />
              </FieldWrap>
              <FormFooter>
                <Button as="button" type="submit">Kirim Pesan</Button>
              </FormFooter>
            </Form>
          </Grid>
        </Inner>
      </Wrap>
  );
}
