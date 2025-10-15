import React from "react";
import { ThemeProvider, Container, Typography, Divider, Card } from "@mui/material";
import theme from "./theme";

// Import all custom components
import CardDemo from "./components/CardDemo";
import ListDemo from "./components/ListDemo";
import AvatarBadge from "./components/AvatarBadgeDemo";
import TableDemo from "./components/TableDemo";
import Accordion from "./components/AccordionDemo";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* Main container for page content */}
      <Container sx={{ py: 4 }}>
        {/* Page title */}
        <Typography variant="h3" gutterBottom>
          Bench Berjuega
        </Typography>

        <Divider sx={{ my: 4 }} />

        {/* Card section */}
        <Container sx={{ display: "flex" }}>
          <CardDemo />

          <Container>
            {/* List section */}
            <ListDemo />

            <Divider sx={{ my: 4 }} />

            {/* Avatar badge section */}
            <AvatarBadge />
          </Container>
        </Container>

        <Divider sx={{ my: 4 }} />

        {/* Table section */}
        <TableDemo />

        <Divider sx={{ my: 4 }} />

        {/* Accordion / FAQ section */}
        <Accordion />
      </Container>
    </ThemeProvider>
  );
}

// This App component demonstrates usage of all the custom components created earlier:
// CardDemo, ListDemo, AvatarBadge, TableDemo, and Accordion.
