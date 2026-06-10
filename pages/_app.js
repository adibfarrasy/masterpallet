import { Global, css } from "@emotion/react";
import { theme } from "../src/theme";

const globalStyles = css`
  html {
    font-family: ${theme.font};
    font-weight: 400;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-size-adjust: 100%;
    scroll-behavior: smooth;
  }
  ::selection {
    background: ${theme.colors.signalRed};
    color: #fff;
  }
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    color: ${theme.colors.text};
    background: ${theme.colors.bg};
    line-height: 1.5;
  }
  a {
    text-decoration: none;
    color: inherit;
    background: transparent;
  }
  button {
    font: inherit;
    letter-spacing: inherit;
    background: none;
    border: none;
    cursor: pointer;
    color: inherit;
  }
  img {
    max-width: 100%;
    display: block;
    border-style: none;
  }
  h1,
  h2,
  h3 {
    line-height: 1.2;
  }
`;

export default function App({ Component, pageProps }) {
  return (
    <>
      <Global styles={globalStyles} />
      <Component {...pageProps} />
    </>
  );
}
