export const theme = {
  colors: {
    primary: "#0d9846",
    secondary: "#75bd56",
    accent: "#69b34c",
    highlight: "#8dd36a",
    field: "#6bb94e",
    background: "#17130d",
    foreground: "#f7f0e5",
    muted: "#22180f",
    panel: "#243019",
    surface: "#f7f0e5",
    surfaceMuted: "#e8dcc9",
    surfaceText: "#21170f",
    crop: "#cfe9bf",
  },
  fonts: {
    heading: "'Playfair Display', serif",
    body: "'Inter', sans-serif",
  },
  radius: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
  },
} as const;

export type Theme = typeof theme;
