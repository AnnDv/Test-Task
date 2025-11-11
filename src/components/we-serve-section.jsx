import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const styles = {
  container: { pt: { xs: "60px", md: "85px" }, pb: { xs: "40px", md: "58px" } },
  sectionTitle: {
    fontWeight: 700,
    color: "#1C1C1C",
    textTransform: "uppercase",
    fontSize: { xs: "20px", md: "42px" },
    fontFamily: "Montserrat",
  },
  line: {
    width: 80,
    height: "1px",
    bgcolor: "#1C1C1C",
    mx: "auto",
  },
  subtitle: {
    mb: 6,
    color: "#1C1C1C",
    fontWeight: 400,
    fontSize: { xs: "12px", md: "17px" },
    fontFamily: "Hind",
  },
};

export const WeServeSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box sx={{ bgcolor: "#fff" }}>
      <Container maxWidth="lg" sx={styles.container}>
        <Typography
          variant="h3"
          component="h2"
          align="center"
          sx={styles.sectionTitle}
        >
          We serve you like a king
        </Typography>
        <Stack
          direction="row"
          justifyContent="center"
          spacing={"67px"}
          paddingY={"32px"}
        >
          <Box sx={styles.line} />
          <Box sx={styles.line} />
        </Stack>
        <Typography variant="h6" align="center" sx={styles.subtitle}>
          We offer you a super VIP experience in middle of New York.
        </Typography>

        <Box
          component="img"
          src={
            isMobile
              ? "./assets/servive-image-full.jpg"
              : "./assets/servive-image.jpg"
          }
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
