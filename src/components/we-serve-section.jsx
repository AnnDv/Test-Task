import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
} from "@mui/material";

export const WeServeSection = () => {
  return (
    <Box sx={{ bgcolor: "#fff" }}>
      <Container maxWidth="lg" sx={{ pt: '85px', pb: '58px' }}>
        <Typography
          variant="h3"
          component="h2"
          align="center"
          sx={{
            fontWeight: 700,
            color: "#1a1a1a",
            textTransform: "uppercase",
            fontSize: "42px",
            fontFamily: "Montserrat",
          }}
        >
          We serve you like a king
        </Typography>
        <Stack direction="row" justifyContent="center" spacing={'67px'} paddingY={'32px'}>
          <Box
            sx={{
              width: 80,
              height: '1px',
              bgcolor: "#1a1a1a",
              mx: "auto",
            }}
          />
          <Box
            sx={{
              width: 80,
              height: '1px',
              bgcolor: "#1a1a1a",
              mx: "auto",
            }}
          />
        </Stack>
        <Typography
          variant="h6"
          align="center"
          sx={{
            mb: 6,
            color: "#1a1a1a",
            fontWeight: 400,
            fontSize: "17px",
            fontFamily: "Hind",
          }}
        >
          We offer you a super VIP experience in middle of New York.
        </Typography>

        <Box
          component="img"
          src={"./images/image22.jpg"}
          alt="Luxury limo service with chauffeur"
          sx={{
            width: "100%",
            height: "auto",
          }}
        />
      </Container>
    </Box>
  );
};
