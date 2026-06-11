import { Global, css } from "@emotion/react";
import { theme } from "../src/theme";

const globalStyles = css`
  @font-face {
    font-family: 'NeueFrutiger';
    src: url('/fonts/neue-frutiger-book.woff2') format('woff2'),
         url('/fonts/neue-frutiger-book.woff') format('woff');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'NeueFrutiger';
    src: url('/fonts/neue-frutiger-book-italic.woff2') format('woff2'),
         url('/fonts/neue-frutiger-book-italic.woff') format('woff');
    font-weight: 300;
    font-style: italic;
    font-display: swap;
  }
  @font-face {
    font-family: 'NeueFrutiger';
    src: url('/fonts/neue-frutiger-regular.woff2') format('woff2'),
         url('/fonts/neue-frutiger-regular.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'NeueFrutiger';
    src: url('/fonts/neue-frutiger-italic.woff2') format('woff2'),
         url('/fonts/neue-frutiger-italic.woff') format('woff');
    font-weight: 400;
    font-style: italic;
    font-display: swap;
  }
  @font-face {
    font-family: 'NeueFrutiger';
    src: url('/fonts/neue-frutiger-bold.woff2') format('woff2'),
         url('/fonts/neue-frutiger-bold.woff') format('woff');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'NeueFrutiger';
    src: url('/fonts/neue-frutiger-bold-italic.woff2') format('woff2'),
         url('/fonts/neue-frutiger-bold-italic.woff') format('woff');
    font-weight: 700;
    font-style: italic;
    font-display: swap;
  }

  html {
    font-size: 20px;
    font-family: ${theme.font};
    font-weight: 400;
    letter-spacing: -0.04em;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-size-adjust: 100%;
    scroll-behavior: smooth;
  }
  ::selection {
    background: ${theme.colors.yellow};
    color: #111;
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
    line-height: 1.55;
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
  h1, h2, h3, h4 {
    line-height: 1.15;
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
