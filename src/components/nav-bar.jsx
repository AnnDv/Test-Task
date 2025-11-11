import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Select,
  MenuItem,
} from "@mui/material";

export const NavBar = () => {
  return (
    <AppBar position="static" sx={{ bgcolor: "#1E1E1E" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            component="img"
            src={"./images/logo.png"}
            alt="Limo King Logo"
            sx={{
              height: "35px",
              width: "180px",
              cursor: "pointer",
              marginLeft: "173px",
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <Button sx={{ color: "#FFFFFF" }}>
            <Typography fontSize={"13px"} fontWeight={700}>
              HOME
            </Typography>
          </Button>
          {["PAGES", "OUR FLEET", "SERVICE RATES", "PORTFOLIO"].map((item) => (
            <Button key={item} sx={{ color: "white", opacity: 0.5 }}>
              <Typography
                fontFamily={"Hind"}
                fontWeight={700}
                fontSize={"13px"}
              >
                {item}
              </Typography>
            </Button>
          ))}

          <Select
            defaultValue="ENG"
            variant="standard"
            disableUnderline
            sx={{
              color: "#FFFFFF",
              "& .MuiSvgIcon-root": { color: "#FFFFFF" },
              fontSize: 13,
              fontFamily: "'Hind', sans-serif",
              fontWeight: 700,
            }}
          >
            <MenuItem value="ENG">ENG</MenuItem>
            <MenuItem value="RO">RO</MenuItem>
            <MenuItem value="RU">RU</MenuItem>
          </Select>
        </Box>
        <Box
          display={"flex"}
          alignItems="center"
          gap={1.5}
          marginRight={"106px"}
        >
          <Box
            component="img"
            src={"./images/phone-icon.png"}
            alt="phone"
            sx={{
              height: "15px",
              width: "15px",
            }}
          />
          <Typography fontFamily={"Hind"} fontSize={"13px"} fontWeight={400}>
            (1)-212-333-4343
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
