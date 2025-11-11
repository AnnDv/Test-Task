import React from 'react';
import { Box, Container, Typography, Grid, Card, CardMedia, CardContent, Button, Stack } from '@mui/material';

export const FleetSection = () => {
  const fleetData = [
    { id: 1, alt: 'car#1' },
    { id: 2, alt: 'car#2' },
    { id: 3, alt: 'car#3' },
    { id: 4, alt: 'car#4' },
    { id: 5, alt: 'car#1' },
    { id: 6, alt: 'car#6' }
  ];

  return (
    <Box sx={{ bgcolor: '#fff' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography
          variant="h3"
          component="h2"
          align="center"
          sx={{
            fontWeight: 700,
            mb: 1,
            color: '#1a1a1a',
            textTransform: 'uppercase',
            fontSize: '26px',
            fontFamily: 'Montserrat',
          }}
        >
          our fleet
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

        <Grid container spacing={4} justifyContent={'space-between'}>
          {fleetData.map((vehicle) => (
            <Grid item xs={12} sm={4} md={4} key={vehicle.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: 'none',
                }}
              >
                <CardMedia
                  component="img"
                  height="180"
                  image={'./images/limo.png'}
                  alt={vehicle.alt}
                  sx={{ objectFit: 'contain' }}
                />
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', py: 3 }}>
                  <Button
                    variant="text"
                    sx={{
                      color: '#1a1a1a',
                      px: 4,
                      py: 1,
                      fontWeight: 700,
                      fontFamily:'Montserrat',
                      fontSize: '16px',
                      letterSpacing: '1px',
                      transition: 'opacity 0.4s ease',
                      '&:hover': {
                        bgcolor: 'transparent',
                        opacity: 0.6,
                        
                      }
                    }}
                  >
                    hire this car
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}