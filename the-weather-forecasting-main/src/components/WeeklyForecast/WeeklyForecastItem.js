import React from "react";
import { Box, SvgIcon, Typography } from "@mui/material";
import AirIcon from "@mui/icons-material/Air";
import FilterDramaIcon from "@mui/icons-material/FilterDrama";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import { ReactComponent as HumidityIcon } from "../../assets/humidity.svg";

const WeeklyForecastItem = ({ value, type, darkMode = true }) => {
  let iconContent;

  if (type === "temperature")
    iconContent = (
      <ThermostatIcon
        sx={{ fontSize: { xs: "15px", sm: "16px", md: "18px" } }}
      />
    );
  else if (type === "wind")
    iconContent = (
      <AirIcon sx={{ fontSize: { xs: "15px", sm: "16px", md: "18px" } }} />
    );
  else if (type === "clouds")
    iconContent = (
      <FilterDramaIcon
        sx={{ fontSize: { xs: "15px", sm: "16px", md: "18px" } }}
      />
    );
  else if (type === "humidity")
    iconContent = (
      <SvgIcon
        component={HumidityIcon}
        inheritViewBox
        sx={{
          fontSize: { xs: "15px", sm: "16px", md: "18px" },
        }}
      />
    );
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "31px",
        color: darkMode ? "rgba(255, 255, 255, .7)" : "rgba(0, 0, 0, .7)",
        gap: { xs: "3px", sm: "4px", md: "6px" },
        width: "100%",
        transition: "color 0.3s ease",
      }}
    >
      {iconContent}
      <Typography
        variant="p"
        component="p"
        sx={{
          fontSize: { xs: "12px", sm: "13px" },
          fontWeight: { xs: "400", sm: "600" },
          color: darkMode ? "white" : "#333",
          transition: "color 0.3s ease",
          fontFamily: "Poppins",
          lineHeight: 1,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
};

export default WeeklyForecastItem;
