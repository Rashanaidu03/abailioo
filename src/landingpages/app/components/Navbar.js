import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../../assets/brand-logo.png";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const navItems = [
    { label: "Services", id: "services" },
    { label: "Clients", id: "clients" },
    // { label: "Portfolio", id: "portfolio" },
    { label: "Our Process", id: "process" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact Us", id: "contact-us" },
  ];

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "white", padding: "6px 16px" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* Logo */}
        <a href="https://abilioit.com/" target="_blank">
          <Box component="img" loading='lazy' src={logo} alt="Abilio Logo" sx={{ height: 40 }} />

        </a>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3, alignItems: "center", color: "black" }}>
          {navItems.map((item, index) => (
            <a
              key={index}
              href={`#${item.id}`}
              style={{
                textDecoration: "none",
                color: "black",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              {item.label}
            </a>
          ))}
        </Box>

        {/* Mobile Menu Icon */}
        <IconButton sx={{ display: { xs: "block", md: "none" }, color: "black" }} onClick={toggleDrawer(true)}>
          <MenuIcon />
        </IconButton>

        {/* Drawer for Mobile Navigation */}
        <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
          <a href="https://abilioit.com/" target="_blank">
            <Box component="img" loading='lazy'  src={logo} alt="Abilio Logo" sx={{ height: 40, margin: "20px 16px" }} />
          </a>
          <Box sx={{ width: 250, padding: "16px" }}>
            <List>
              {navItems.map((item, index) => (
                <ListItem button key={index} component="a" href={`#${item.id}`} onClick={toggleDrawer(false)}>
                  <ListItemText primary={item.label} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
