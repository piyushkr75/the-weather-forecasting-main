import { Box, Grid, SvgIcon } from "@mui/material";
import React from "react";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import AirIcon from "@mui/icons-material/Air";
import FilterDramaIcon from "@mui/icons-material/FilterDrama";
import { ReactComponent as HumidityIcon } from "../../../assets/humidity.svg";

const AirConditionsItem = ({ title, value, type, darkMode = true }) => {
  let iconContent;

  if (type === "temperature")
    iconContent = <ThermostatIcon sx={{ fontSize: "18px" }} />;
  else if (type === "wind") iconContent = <AirIcon sx={{ fontSize: "18px" }} />;
  else if (type === "clouds")
    iconContent = <FilterDramaIcon sx={{ fontSize: "18px" }} />;
  else if (type === "humidity")
    iconContent = (
      <SvgIcon
        component={HumidityIcon}
        inheritViewBox
        sx={{ fontSize: "18px" }}
      />
    );

  return (
    <Grid
      item
      xs={3}
      sx={{
        padding: "0",
        height: "80px",
      }}
    >
      <Grid
        item
        xs={12}
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          width: "100%",
          height: "40px",
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: darkMode ? "rgba(255, 255, 255, .7)" : "rgba(0, 0, 0, .7)",
            transition: "color 0.3s ease",
            padding: 0,
          }}
        >
          {iconContent}
        </Box>
        <Box
          sx={{
            color: darkMode ? "rgba(255, 255, 255, .7)" : "rgba(0, 0, 0, .7)",
            transition: "color 0.3s ease",
            fontSize: { xs: "10px", sm: "12px", md: "14px" },
            paddingLeft: { xs: "0px", sm: "4px", md: "6px" },
            paddingTop: { xs: "2px", sm: "0px" },
            display: "flex",
            alignItems: "center",
          }}
        >
          {title}
        </Box>
      </Grid>
      <Grid
        item
        xs={12}
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{ height: "40px" }}
      >
        <Box
          sx={{
            fontFamily: "Poppins",
            fontWeight: "600",
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            color: darkMode ? "white" : "#333",
            transition: "color 0.3s ease",
            lineHeight: 1,
          }}
        >
          {value}
        </Box>
      </Grid>
    </Grid>
  );
};

export default AirConditionsItem;
