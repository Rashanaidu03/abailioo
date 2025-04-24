import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: `"Poppins", sans-serif`,
  },
  palette: {
    primary: {
      main: "#2B58D6",
    },
    secondary: {
      main: "#FFA200",
    },
    text: {
      primary: "#151F2D",
    },
    background: {
      default: "#F8F9FA",
      paper: "#FFFFFF",
    },
    action: {
      hover: "#FFCE54",
    },
    divider: "#E0E0E0",
  },
});

export default theme;
