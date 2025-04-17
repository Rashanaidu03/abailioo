import { createTheme, ThemeProvider } from "@mui/material";
import "./App.css";
import React from "react";
// import Service from "./Pages/Services/Service";
// import AboutUs from "./Pages/AboutUs/AboutUs";
import HoverRotateIcons from "./HoverRotateIcons";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Testimonial from "./Pages/Home/Testimonial";
import HeroSection from "./Pages/Home/HeroSection";
import WhyChooseUs from "./Pages/Home/WhyChooseUs";
import BoardofExecutives from "./Pages/BoardofExecutives/BoardofExecutives";
import DomainExpertise from "./Pages/Domain Expertise/DomainExpertise";
import Events from "./Pages/Events/Events";

const theme = createTheme({
  palette: {
    success: {
      main: "#26D287E5",
      background: "#EDFAF5",
    },
    primary: {
      main: "#2B58D6E5",
      contrastText: "#fff",
    },
    secondary: {
      main: "#FFA200",
      contrastText: "#292929",
    },
    footer: {
      main: "#BCBCBC",
    },
    error: {
      main: "#FF0000",
    },
    default: {
      main: "#445371",
      background: "#44537126",
    },
  },
  typography: {
    fontFamily: ["DM Sans"].join(","),
    fontSize: 14,
    fontWeightBold: 700,
    h1: {
      fontFamily: "DM Sans",
      fontWeight: 300,
      fontSize: "80px",
    },
    h2: {
      fontFamily: "DM Sans",
      fontWeight: 300,
      fontSize: "48px",
    },
    h3: {
      fontFamily: "DM Sans",
      fontWeight: 400,
      fontSize: "40px",
    },
    h4: {
      fontFamily: "DM Sans",
      fontWeight: 400,
      fontSize: "28px",
      lineHeight: "23.12px",
      letterSpacing: "0.00735em",
    },
    h5: {
      fontFamily: "DM Sans",
      fontWeight: 600,
      fontSize: "20px",
      lineHeight: "26.67px",
    },
    h6: {
      fontFamily: "DM Sans",
      fontWeight: 500,
      fontSize: "16px",
      lineHeight: "25.6px",
    },
    body1: {
      fontFamily: "Heebo",
      fontWeight: 400,
      fontSize: "1rem",
      lineHeight: 1.5,
      letterSpacing: "0.00938em",
      color: "#000000",
    },
    body2: {
      fontFamily: "Heebo",
      fontWeight: 400,
      fontSize: "12px",
      lineHeight: "20px",
      letterSpacing: "0.01071em",
      color: "#000000",
    },
    button: {
      fontFamily: "DM Sans",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "24.5px",
      letterSpacing: "0.02857em",
      textTransform: "none",
    },
    caption: {
      fontFamily: "DM Sans",
      fontWeight: 400,
      fontSize: "12px",
      lineHeight: "17px",
      letterSpacing: "0.03333em",
    },
    overline: {
      fontFamily: "DM Sans",
      fontWeight: 400,
      fontSize: "12px",
      lineHeight: "21.33px",
      letterSpacing: "0.08333em",
      textTransform: "uppercase",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          textTransform: "none",
        },
        contained: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        outlined: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* <Navbar />
      <HeroSection />
      <HoverRotateIcons />
      <WhyChooseUs />
      <Testimonial />
      <Footer /> */}
      {/* <BoardofExecutives/> */}
      {/* <DomainExpertise/> */}
      <Events/>
    </ThemeProvider>
  )
}

export default App;
