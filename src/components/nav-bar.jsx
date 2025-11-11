import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Select,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const styles = {
  box: {
    height: { xs: "32px", md: "35px" },
    width: { xs: "140px", md: "180px" },
    marginLeft: { xs: 0, md: "32px", lg: "173px" },
    cursor: "pointer",
  },
  itemsBox: {
    display: { xs: "none", md: "flex" },
    alignItems: "center",
    gap: 5,
  },
  select: {
    color: "#FFFFFF",
    "& .MuiSvgIcon-root": { color: "#FFFFFF" },
    fontSize: 13,
    fontFamily: "Hind",
    fontWeight: 700,
    bgColor: "transparent",
    "&:hover": { color: "#1EACC7" },
  },
  drawerBoxTitle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    p: 2,
  },
  homeBtn: {
    color: "#FFFFFF",
    bgcolor: "transparent",
    "&:hover": { color: "#1EACC7" },
  },
  itemsBtn: {
    color: "white",
    opacity: 0.7,
    "&:hover": { color: "#1EACC7" },
    bgcolor: "transparent",
  },
};

export const NavBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const menuItems = [
    "HOME",
    "PAGES",
    "OUR FLEET",
    "SERVICE RATES",
    "PORTFOLIO",
  ];

  return (
    <>
      <AppBar
        position="static"
        sx={{ bgcolor: { xs: "#232323", md: "#1C1C1C" }, boxShadow: "none" }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            px: { xs: 2, md: 0 },
            py: { xs: 2, md: 0 },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box
              component="img"
              src={"./assets/logo.png"}
              alt="Limo King Logo"
              sx={styles.box}
            />
          </Box>

          <Box sx={styles.itemsBox}>
            <Button sx={styles.homeBtn}>
              <Typography fontSize={"13px"} fontWeight={700}>
                HOME
              </Typography>
            </Button>
            {["PAGES", "OUR FLEET", "SERVICE RATES", "PORTFOLIO"].map(
              (item) => (
                <Button key={item} sx={styles.itemsBtn}>
                  <Typography
                    fontFamily={"Hind"}
                    fontWeight={700}
                    fontSize={"13px"}
                  >
                    {item}
                  </Typography>
                </Button>
              )
            )}

            <Select
              defaultValue="ENG"
              variant="standard"
              disableUnderline
              sx={styles.select}
            >
              <MenuItem value="ENG">ENG</MenuItem>
              <MenuItem value="RO">RO</MenuItem>
              <MenuItem value="RU">RU</MenuItem>
            </Select>
          </Box>

          <Box
            display={{ xs: "none", md: "flex" }}
            alignItems="center"
            gap={1.5}
            marginRight={{ md: "32px", lg: "106px" }}
          >
            <Box
              component="img"
              src={"./assets/phone-icon.png"}
              alt="phone"
              sx={{ height: "15px", width: "15px" }}
            />
            <Typography fontFamily={"Hind"} fontSize={"13px"} fontWeight={400}>
              (1)-212-333-4343
            </Typography>
          </Box>

          <IconButton
            sx={{
              display: { xs: "block", md: "none" },
              color: "white",
            }}
            onClick={toggleDrawer(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        slotProps={{
          paper: { sx: { bgcolor: "#1E1E1E", color: "#fff", width: 250 } },
        }}
      >
        <Box sx={styles.drawerBoxTitle}>
          <Typography ontFamily="Montserrat" fontWeight={700} fontSize={20}>
            LIMO<span style={{ color: "#00bcd4" }}>KING</span>
          </Typography>
          <IconButton onClick={toggleDrawer(false)} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "#333" }} />

        <List>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item}
              sx={{
                "&:hover": { color: "#00bcd4" },
              }}
            >
              <ListItemText
                primary={item}
                sx={{
                  fontFamily: "Hind",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: "#333", mt: 1 }} />

        <Box sx={{ p: 2 }}>
          <Typography fontFamily="Hind" fontSize="14px">
            (1)-212-333-4343
          </Typography>
          <Typography
            fontFamily="Hind"
            fontSize="13px"
            color="#00bcd4"
            sx={{ mt: 1 }}
          >
            book@limokingtheme.com
          </Typography>
        </Box>
      </Drawer>
    </>
  );
};
