import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const styles = {
  sectionTitle: {
    fontWeight: 700,
    mb: 1,
    color: "#1C1C1C",
    textTransform: "uppercase",
    fontSize: { xs: "20px", md: "26px" },
    fontFamily: "Montserrat",
  },
  line: { width: 80, height: "1px", bgcolor: "#1C1C1C", mx: "auto" },
  cardContainer: {
    width: "100%",
    maxWidth: { xs: "400px", sm: "100%" },
    height: "100%",
    display: "flex",
    flexDirection: "column",
    boxShadow: "none",
  },
  button: {
    color: "#1C1C1C",
    px: 4,
    py: 1,
    fontWeight: 700,
    fontFamily: "Montserrat",
    fontSize: "16px",
    letterSpacing: "1px",
    transition: "opacity 0.4s ease",
    "&:hover": {
      bgcolor: "transparent",
      opacity: 0.6,
    },
  },
  showMoreBtn: {
    width: "100%",
    bgcolor: "#1EACC7",
    color: "#fff",
    py: 1.5,
    fontFamily: "Montserrat",
    fontWeight: 700,
    fontSize: "16px",
    textTransform: "none",
    boxShadow: "none",
    "&:hover": { bgcolor: "#188fa6ff" },
  },
};

export const FleetSection = () => {
  const fleetData = [
    { id: 1, alt: "car#1" },
    { id: 2, alt: "car#2" },
    { id: 3, alt: "car#3" },
    { id: 4, alt: "car#4" },
    { id: 5, alt: "car#5" },
    { id: 6, alt: "car#6" },
  ];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [visibleCount, setVisibleCount] = useState(
    isMobile ? 3 : fleetData.length
  );

  useEffect(() => {
    setVisibleCount(isMobile ? 3 : fleetData.length);
  }, [fleetData.length, isMobile]);

  const handleShowMore = () => {
    setVisibleCount(fleetData.length);
  };

  return (
    <Box>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography align="center" sx={styles.sectionTitle}>
          our fleet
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

        <Grid
          container
          spacing={4}
          justifyContent={{
            xs: "center",
            md: "space-around",
            lg: "space-between",
          }}
        >
          {fleetData.slice(0, visibleCount).map((vehicle) => (
            <Grid
              item
              xs={12}
              sm={4}
              md={4}
              key={vehicle.id}
              sx={{
                display: "flex",
                justifyContent: isMobile ? "center" : "space-between",
              }}
            >
              <Card sx={styles.cardContainer}>
                <CardMedia
                  component="img"
                  height="180"
                  image={"./assets/limo.png"}
                  alt={vehicle.alt}
                  sx={{ objectFit: "contain" }}
                />
                <CardContent sx={{ flexGrow: 1, textAlign: "center", py: 3 }}>
                  <Button variant="text" sx={styles.button}>
                    hire this car
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {isMobile && visibleCount < fleetData.length && (
          <Box sx={{ textAlign: "center", mt: 3, px: "16px" }}>
            <Button
              variant="contained"
              onClick={handleShowMore}
              sx={styles.showMoreBtn}
            >
              Show more
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};
