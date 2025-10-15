import { createTheme } from "@mui/material";

// Create a custom MUI theme
const theme = createTheme({
  palette: {
    primary: { main: "#353535ff" },   // Primary color used in buttons, links, etc.
    secondary: { main: "#ffbd68ff" }, // Secondary color for accents or highlights
    blue: { main: "rgba(152, 205, 255, 1)" } // Custom color for special elements
  },
});

export default theme;
