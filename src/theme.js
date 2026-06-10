// Design tokens — see DESIGN.md ("Industrial Signal" red/black/white system).
// Red is the only chroma; black & white are the neutrals.
const palette = {
  signalRed: "#bd202e",
  ember: "#e2231a",
  oxide: "#8c1620",
  ink: "#111111",
  carbon: "#1c1c1c",
  paper: "#ffffff",
  concrete: "#f4f4f4",
  steel: "#5a5a5a",
  slate: "#9a9a9a",
  hairline: "rgba(17,17,17,0.10)",
};

export const theme = {
  colors: {
    ...palette,
    // semantic aliases used across components
    primary: palette.signalRed,
    primaryLight: palette.ember,
    primaryDark: palette.oxide,
    dark: palette.ink,
    light: palette.paper,
    text: palette.ink,
    muted: palette.steel,
    footer: palette.ink,
    bg: palette.paper,
    bgAlt: palette.concrete,
    border: palette.hairline,
    cardShadow: "rgba(17,17,17,0.08)",
  },
  // Archivo — industrial grotesque (loaded via Google Fonts in _document)
  font: "'Archivo', 'Archivo Expanded', 'Helvetica Neue', Arial, sans-serif",
  // Oswald — condensed, rugged-formal industrial display (nav, optional headings)
  fontDisplay: "'Oswald', 'Archivo', 'Helvetica Neue', Arial, sans-serif",
  maxWidth: "75rem", // 1200px content container
  pad: "0 5vw",
  radius: "8px", // cards
  radiusButton: "4px",
  // signature recipes from DESIGN.md
  duotone: "linear-gradient(180deg, #bd202e 0%, #8c1620 100%)",
  hazard: "repeating-linear-gradient(45deg, #bd202e 0 12px, #111111 12px 24px)",
  eyebrowTracking: "0.12em",
};
