import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Card,
  CardContent,
  Avatar,
  IconButton,
} from "@mui/material";
import {
  Star,
  StarBorder,
  ArrowBackIos,
  ArrowForwardIos,
} from "@mui/icons-material";

export const ReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerView = 4;

  const reviews = [
    {
      id: 1,
      rating: 4,
      text: "Am avut o experiență excelentă cu această companie de transport VIP! De la prima interacțiune până la finalul călătoriei, totul a fost organizat impecabil. Șoferii sunt punctuali, foarte politicoși și atenți la detalii.",
      author: "Chloe Martin",
      position: "CEO",
      avatar: "./assets/avatar.png",
    },
    {
      id: 2,
      rating: 4,
      text: "Am avut o experiență excelentă cu această companie de transport VIP! De la prima interacțiune până la finalul călătoriei, totul a fost organizat impecabil. Șoferii sunt punctuali, foarte politicoși și atenți la detalii.",
      author: "Chloe Martin",
      position: "CEO",
      avatar: "./assets/avatar.png",
    },
    {
      id: 3,
      rating: 4,
      text: "Am avut o experiență excelentă cu această companie de transport VIP! De la prima interacțiune până la finalul călătoriei, totul a fost organizat impecabil. Șoferii sunt punctuali, foarte politicoși și atenți la detalii.",
      author: "Chloe Martin",
      position: "CEO",
      avatar: "./assets/avatar.png",
    },
    {
      id: 4,
      rating: 4,
      text: "Am avut o experiență excelentă cu această companie de transport VIP! De la prima interacțiune până la finalul călătoriei, totul a fost organizat impecabil. Șoferii sunt punctuali, foarte politicoși și atenți la detalii.",
      author: "Chloe Martin",
      position: "CEO",
      avatar: "./assets/avatar.png",
    },
    {
      id: 5,
      rating: 4,
      text: "Am avut o experiență excelentă cu această companie de transport VIP! De la prima interacțiune până la finalul călătoriei, totul a fost organizat impecabil. Șoferii sunt punctuali, foarte politicoși și atenți la detalii.",
      author: "Chloe Martin",
      position: "CEO",
      avatar: "./assets/avatar.png",
    },
  ];

  const maxIndex = reviews.length - cardsPerView;

  const handleNext = () => {
    if (currentIndex < maxIndex) setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const isAtStart = currentIndex === 0;
  const isAtEnd = currentIndex === maxIndex;

  const cardWidth = 100 / cardsPerView;

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) =>
      i < rating ? (
        <Star key={i} sx={{ color: "#2B56E1", fontSize: "24px" }} />
      ) : (
        <StarBorder key={i} sx={{ color: "#2B56E1", fontSize: "24px" }} />
      )
    );

  return (
    <Box sx={{ bgcolor: "#fff", py: 8 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          component="h2"
          align="center"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: "#1E1E1E",
            textTransform: "uppercase",
            fontSize: "26px",
            fontFamily: "Montserrat",
          }}
        >
          our reviews
        </Typography>

        <Stack direction="row" justifyContent="center" spacing={"67px"} py={4}>
          <Box sx={{ width: 80, height: "1px", bgcolor: "#1E1E1E" }} />
          <Box sx={{ width: 80, height: "1px", bgcolor: "#1E1E1E" }} />
        </Stack>

        <Box sx={{ overflow: "hidden", width: "100%", pb: 2, mt: 3 }}>
          <Box
            sx={{
              display: "flex",
              gap: 3,
              transition: "transform 0.5s ease-in-out",
              transform: `translateX(calc(-${currentIndex * cardWidth}% - ${
                currentIndex * 12
              }px))`,
              alignItems: "stretch",
            }}
          >
            {reviews.map((review) => (
              <Box
                key={review.id}
                sx={{
                  minWidth: `calc(${cardWidth}% - 18px)`,
                  flex: `0 0 calc(${cardWidth}% - 18px)`,
                  height: "100%",
                }}
              >
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    bgcolor: "#F6F7F9",
                    borderRadius: "20px",
                    boxShadow: "none",
                    padding: "20px 16px",
                  }}
                >
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      p: 0,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box sx={{ display: "flex", mb: 2 }}>
                      {renderStars(review.rating)}
                    </Box>

                    <Typography
                      sx={{
                        fontSize: "12px",
                        lineHeight: 1.2,
                        color: "#1C1C1C",
                        fontFamily: "Montserrat",
                        fontWeight: 500,
                        flexGrow: 1,
                        mb: 4,
                      }}
                    >
                      {review.text}
                    </Typography>
                  </CardContent>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{ pt: 2 }}
                  >
                    <Avatar
                      src={review.avatar}
                      alt={review.author}
                      sx={{
                        width: 42,
                        height: 42,
                        bgcolor: "#C4C4C4",
                        fontSize: "16px",
                      }}
                    >
                      {review.author[0]}
                    </Avatar>
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: "14px",
                          fontFamily: "Montserrat",
                          color: "#1E1E1E",
                        }}
                      >
                        {review.author}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "12px",
                          color: "#757575",
                          fontFamily: "Montserrat",
                        }}
                      >
                        {review.position}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </Box>
            ))}
          </Box>
        </Box>

        <Stack direction="row" justifyContent="center" spacing={2} mt={4}>
          <IconButton
            onClick={handlePrev}
            disabled={isAtStart}
            sx={{
              color: isAtStart ? "#e0e0e0" : "#1E1E1E",
              "&:hover": {
                color: isAtStart ? "#e0e0e0" : "#666",
              },
              "&.Mui-disabled": { color: "#e0e0e0" },
            }}
          >
            <ArrowBackIos />
          </IconButton>
          <IconButton
            onClick={handleNext}
            disabled={isAtEnd}
            sx={{
              color: isAtEnd ? "#e0e0e0" : "#1E1E1E",
              "&:hover": {
                color: isAtEnd ? "#e0e0e0" : "#666",
              },
              "&.Mui-disabled": { color: "#e0e0e0" },
            }}
          >
            <ArrowForwardIos />
          </IconButton>
        </Stack>
      </Container>
    </Box>
  );
};
