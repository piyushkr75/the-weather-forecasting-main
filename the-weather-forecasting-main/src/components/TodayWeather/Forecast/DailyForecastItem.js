import { Box, Typography } from "@mui/material";
import React from "react";
import { weatherIcon } from "../../../utilities/IconsUtils";

const DailyForecastItem = ({ item, data, darkMode = true }) => {
  return (
    <Box
      sx={{
        background: darkMode
          ? "linear-gradient(0deg, rgba(255, 255, 255, .05) 0%, rgba(171, 203, 222, .05) 100%) 0% 0%"
          : "linear-gradient(0deg, rgba(0, 0, 0, .05) 0%, rgba(116, 185, 255, .1) 100%) 0% 0%",
        borderRadius: "8px",
        boxShadow: darkMode
          ? "rgba(0, 0, 0, 0.05) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px"
          : "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -2px",
        transition: "background 0.3s ease, box-shadow 0.3s ease",
        textAlign: "center",
        padding: "4px 0",
        width: "100%",
      }}
    >
      <Typography
        variant="h3"
        component="h3"
        sx={{
          fontWeight: "400",
          fontSize: { xs: "10px", sm: "12px" },
          color: darkMode ? "rgba(255, 255, 255, .7)" : "rgba(0, 0, 0, .7)",
          transition: "color 0.3s ease",
          lineHeight: 1,
          padding: "4px",
          fontFamily: "Poppins",
        }}
      >
        {item.time}
      </Typography>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          color: darkMode ? "white" : "#333",
          transition: "color 0.3s ease",
          padding: "4px",
        }}
      >
        <Box
          component="img"
          sx={{
            width: { xs: "36px", sm: "42px" },
            height: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "center",
            margin: "0 auto",
          }}
          alt="weather"
          src={weatherIcon(`${data.weather[0].icon}.png`)}
        />
      </Box>
      <Typography
        variant="h3"
        component="h3"
        sx={{
          fontWeight: "600",
          fontSize: { xs: "12px", sm: "14px" },
          color: darkMode ? "white" : "#333",
          transition: "color 0.3s ease",
          textTransform: "uppercase",
          lineHeight: 1,
          marginBottom: { xs: "8px", md: "0" },
          fontFamily: "Poppins",
        }}
      >
        {item.temperature}
      </Typography>
    </Box>
  );
};

export default DailyForecastItem;
