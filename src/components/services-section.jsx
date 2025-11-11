import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Avatar,
  useMediaQuery,
  useTheme,
  Stack,
} from "@mui/material";

const styles = {
  box: { py: 5, bgcolor: "#fff", mb: { xs: 4, md: 8 } },
  containerBox: { textAlign: "center", mb: { xs: 4, md: 8 } },
  titleBox: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  serviceTitle: {
    fontWeight: 700,
    color: "#1C1C1C",
    fontSize: { xs: "20px", md: "26px" },
    fontFamily: "Montserrat",
  },
  line: { width: 80, height: "1px", bgcolor: "#1C1C1C", mx: "auto" },
  cardContainer: {
    flex: "1 1 300px",
    maxWidth: 350,
    display: "flex",
    flexDirection: "column",
    bgcolor: "#F6F7F9",
    borderRadius: "20px",
    boxShadow: "none",
    transition: "all 0.3s ease",
    padding: "20px 20px 0 20px",
  },
  subtitle: {
    color: "#1C1C1C",
    mt: 2,
    fontSize: { xs: "12px", md: "17px" },
    fontFamily: "Hind",
  },
  button: {
    color: "#00bcd4",
    bgcolor: { xs: "#EBEBEB", md: "#FFFFFF" },
    fontFamily: "Merriweather",
    fontWeight: 700,
    textTransform: "none",
    fontSize: "14px",
    "&:hover": {
      bgcolor: "transparent",
      color: "#0097a7",
    },
  },
  avatar: {
    width: 60,
    height: 60,
    bgcolor: "#C4C4C4",
    fontSize: "16px",
  },
  cardContent: {
    textAlign: "left",
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "20px 0",
  },
  description: {
    color: "#1C1C1C",
    lineHeight: 1.7,
    mb: 3,
    flex: 1,
    fontWeight: 600,
    fontFamily: "Hind",
    fontSize: "14px",
    opacity: 0.6,
  },
  cardTitle: {
    fontWeight: 700,
    mb: 2,
    color: "#1C1C1C",
    fontSize: "17px",
    fontFamily: "Montserrat",
  },
};

const services = [
  {
    id: 1,
    image: "./assets/image5.png",
    title: "NIGHT PARTIES",
    description:
      "Limos King offers superb lim service in New York and Manhatatan. We are the most popular and has been chosen by many important people.",
  },
  {
    id: 2,
    image: "./assets/image4.png",
    title: "NIGHT PARTIES",
    description:
      "Limos King offers superb lim service in New York and Manhatatan. We are the most popular and has been chosen by many important people.",
  },
  {
    id: 3,
    image: "./assets/image3.png",
    title: "NIGHT PARTIES",
    description:
      "Limos King offers superb lim service in New York and Manhatatan. We are the most popular and has been chosen by many important people.",
  },
];

export const ServicesSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box sx={styles.box}>
      <Container maxWidth="lg">
        <Box sx={styles.containerBox}>
          {isMobile ? (
            <Stack sx={styles.titleBox}>
              <Typography sx={styles.serviceTitle}>OUR SERVICES</Typography>
              <Stack
                direction="row"
                justifyContent="center"
                spacing={"67px"}
                paddingY={"8px"}
              >
                <Box sx={styles.line} />
                <Box sx={styles.line} />
              </Stack>
            </Stack>
          ) : (
            <Stack
              sx={{
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
                gap: 4,
              }}
            >
              <Box sx={styles.line} />
              <Typography sx={styles.serviceTitle}>OUR SERVICES</Typography>
              <Box sx={styles.line} />
            </Stack>
          )}

          <Typography variant="subtitle1" sx={styles.subtitle}>
            Magna Risus Vestibulum Vulputate
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
          }}
        >
          {services.map((service) => (
            <Card key={service.id} sx={styles.cardContainer}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                }}
              >
                <Avatar
                  src={service.image}
                  alt={service.title}
                  sx={styles.avatar}
                >
                  {service.title[0]}
                </Avatar>
              </Box>
              <CardContent sx={styles.cardContent}>
                <Typography sx={styles.cardTitle}>{service.title}</Typography>
                <Typography variant="body2" sx={styles.description}>
                  {service.description}
                </Typography>
                <Button variant="text" sx={styles.button}>
                  Read more
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};
