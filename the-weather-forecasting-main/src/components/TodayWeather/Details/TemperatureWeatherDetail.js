import { Box, Typography } from "@mui/material";
import React from "react";

const TemperatureWeatherDetail = ({
  temperature,
  description,
  darkMode = true,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        height: "100%",
      }}
    >
      <Typography
        variant="h3"
        component="h3"
        sx={{
          fontWeight: "600",
          fontSize: { xs: "12px", sm: "14px", md: "16px" },
          color: darkMode ? "white" : "#333",
          transition: "color 0.3s ease",
          textTransform: "uppercase",
          lineHeight: 1,
          marginBottom: "8px",
          fontFamily: "Poppins",
        }}
      >
        {Math.round(temperature)} °C
      </Typography>
      <Typography
        variant="h4"
        component="h4"
        sx={{
          fontSize: { xs: "10px", sm: "12px", md: "14px" },
          color: darkMode ? "rgba(255,255,255, .7)" : "rgba(0,0,0, .7)",
          transition: "color 0.3s ease",
          lineHeight: 1,
          letterSpacing: { xs: "1px", sm: "0" },
          fontFamily: "Roboto Condensed",
        }}
      >
        {description}
      </Typography>
    </Box>
  );
};

export default TemperatureWeatherDetail;
