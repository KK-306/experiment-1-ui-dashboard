import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#c00000" // CU Red
    },
    secondary: {
      main: "#808080"
    }
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    button: {
      textTransform: "none"
    }
  }
});

export default theme;
