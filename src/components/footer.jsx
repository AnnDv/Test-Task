import React from "react";
import { Box, Container, Typography, Stack } from "@mui/material";

const styles = {
  box: {
    bgcolor: { xs: "#252525", md: "#1C1C1C" },
    color: "#fff",
  },
  container: {
    flexDirection: { xs: "column", md: "row" },
    justifyContent: "flex-start",
    alignItems: { xs: "flex-start", md: "flex-start" },
    gap: { xs: 8, md: 22 },
  },
  menuText: {
    fontSize: "13px",
    fontWeight: 700,
    mb: "30px",
    fontColor: "#F6F6F8",
    fontFamily: "Montserrat",
    textTransform: "uppercase",
  },
  menuItem: {
    fontSize: "14px",
    fontColor: "#F6F6F8",
    fontFamily: "Hind",
    cursor: "pointer",
    transition: "color 0.3s ease",
    opacity: { xs: 0.7, md: 1 },
    "&:hover": {
      color: "#1EACC7",
    },
  },
  contactInfo: {
    fontSize: "13px",
    fontWeight: 700,
    mb: "30px",
    fontColor: "#F6F6F8",
    fontFamily: "Montserrat",
    textTransform: "uppercase",
  },
  infoItems: {
    fontSize: "14px",
    fontColor: "#F6F6F8",
    fontFamily: "Hind",
    opacity: { xs: 0.7, md: 1 },
  },
};

export const Footer = () => {
  const menuItems = [
    "Home",
    "Pages",
    "Our fleet",
    "Service rates",
    "Blog",
    "Portfolio",
  ];

  return (
    <Box sx={styles.box}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack sx={styles.container}>
          <Box>
            <Stack alignItems={"center"}>
              <Box
                component="img"
                src={"./assets/logo.png"}
                alt="Limo King Logo"
                sx={{
                  height: "39px",
                  width: "170px",
                }}
              />
            </Stack>
          </Box>

          <Stack
            flexDirection={{ xs: "column", md: "row" }}
            flex={1}
            gap={{ xs: 5, md: 0 }}
          >
            <Box sx={{ flex: "1" }}>
              <Typography sx={styles.menuText}>Menu</Typography>
              <Stack spacing={1.5}>
                {menuItems.map((item) => (
                  <Typography key={item} sx={styles.menuItem}>
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Box sx={{ flex: "1" }}>
              <Typography sx={styles.contactInfo}>Contact Info</Typography>
              <Stack spacing={2}>
                <Typography sx={{ ...styles.infoItems, lineHeight: 1.6 }}>
                  Address: 184 Main Collins Street West
                  <br />
                  Victoria 8007
                </Typography>
                <Typography sx={styles.infoItems}>+1800-222-3333</Typography>
                <Typography sx={styles.infoItems}>(1)-212-333-4343</Typography>
                <Typography
                  sx={{
                    ...styles.infoItems,
                    cursor: "pointer",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  book@limokingtheme.com
                </Typography>
                <Typography
                  sx={{
                    ...styles.infoItems,
                    cursor: "pointer",
                    "&:hover": {
                      color: "#1EACC7",
                    },
                  }}
                >
                  Our politics
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Stack>
      </Container>

      <Box
        sx={{
          bgcolor: "#0E0E0E",
          py: 2,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            sx={{
              fontSize: "14px",
              color: "#fff",
              fontFamily: "Hind",
              textAlign: "left",
            }}
          >
            Copyright 2019 Developed by Sykors Media
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};
