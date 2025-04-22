import { createTheme, ThemeProvider } from "@mui/material";
import "./App.css";
import React, { useEffect,useState } from "react";
import PageRoute from "./Routes/PageRoute";
import { useLocation } from "react-router-dom";
import Loader from "./Common/Loader";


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
    fontFamily: ["'Montserrat', sans-serif !important"].join(","),
    fontSize: 14,
    fontWeightBold: 700,
    h1: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 300,
      fontSize: "80px",
    },
    h2: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 300,
      fontSize: "48px",
    },
    h3: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 400,
      fontSize: "40px",
    },
    h4: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 400,
      fontSize: "28px",
      lineHeight: "23.12px",
      letterSpacing: "0.00735em",
    },
    h5: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 600,
      fontSize: "20px",
      lineHeight: "26.67px",
    },
    h6: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 500,
      fontSize: "16px",
      lineHeight: "25.6px",
    },
    body1: {
      // fontFamily: "Heebo",
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: 1.5,
      letterSpacing: "0.00938em",
      color: "#000000",
    },
    body2: {

      // fontFamily: "Heebo",
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 400,
      fontSize: "12px",
      lineHeight: "20px",
      letterSpacing: "0.01071em",
      color: "#000000",
    },
    button: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "24.5px",
      letterSpacing: "0.02857em",
      textTransform: "none",
    },
    caption: {
      fontFamily: "'Montserrat', sans-serif !important",
      fontWeight: 400,
      fontSize: "12px",
      lineHeight: "17px",
      letterSpacing: "0.03333em",
    },
    overline: {
      fontFamily: "'Montserrat', sans-serif !important",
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
  const location = useLocation();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoader(true);
    }, 2000);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <ThemeProvider theme={theme}>
      {loader ? <PageRoute /> : <Loader />}
    </ThemeProvider>
  )
}

export default App;
