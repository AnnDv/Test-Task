import React from "react";
import { Box, Typography } from "@mui/material";

export const HeroSection = () => {
  return (
    <Box
      sx={{
        height: { xs: "600px", md: "677px" },
        width: "100%",
        textAlign: "center",
        color: "#fff",
        backgroundImage: 'url("./assets/hero.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0, 0, 0, 0.5)",
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          padding: { xs: 0, md: "32px 0 0 40px" },
        }}
      >
        <Typography
          sx={{
            color: "#1EACC7",
            fontFamily: "Times New Roman",
            fontWeight: 700,
            fontSize: { xs: "46px", md: "59px" },
          }}
        >
          The Best Limos
        </Typography>
        <Typography
          sx={{
            color: "#1EACC7",
            fontFamily: "Times New Roman",
            fontWeight: 400,
            fontSize: "40px",
          }}
        >
          In New York
        </Typography>
        <Typography
          sx={{
            fontWeight: 700,
            fontFamily: "Montserrat",
            color: "#fff",
            fontSize: { xs: "46px", md: "111px" },
            lineHeight: 1.2,
          }}
        >
          LIMO KING
        </Typography>
      </Box>
    </Box>
  );
};
