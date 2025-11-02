import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import WeeklyForecastItem from "./WeeklyForecastItem";

const UnfedForecastItem = ({ day, value, src, darkMode = true }) => {
  return (
    <>
      <Grid
        container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          paddingLeft: { xs: "12px", sm: "20px", md: "32px" },
        }}
      >
        <Typography
          xs={12}
          sx={{
            fontFamily: "Poppins",
            fontWeight: { xs: "400", sm: "600" },
            fontSize: { xs: "12px", sm: "13px", md: "14px" },
            color: darkMode ? "white" : "#333",
            transition: "color 0.3s ease",
            lineHeight: 1,
            height: "31px",
            alignItems: "center",
            display: "flex",
          }}
        >
          {day}
        </Typography>
        <Box
          xs={12}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "31px",
          }}
        >
          <Box
            component="img"
            sx={{
              width: { xs: "24px", sm: "28px", md: "31px" },
              height: "auto",
              marginRight: "4px",
            }}
            alt="weather"
            src={src}
          />
          <Typography
            variant="h4"
            component="h4"
            sx={{
              fontSize: { xs: "12px", md: "14px" },
              color: darkMode ? "rgba(255,255,255, .8)" : "rgba(0,0,0, .8)",
              transition: "color 0.3s ease",
              lineHeight: 1,
              fontFamily: "Roboto Condensed",
            }}
          >
            {value}
          </Typography>
        </Box>
      </Grid>

      <Grid
        container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WeeklyForecastItem
          type="temperature"
          value={value}
          darkMode={darkMode}
        />
        <WeeklyForecastItem type="clouds" value={value} darkMode={darkMode} />
      </Grid>

      <Grid
        container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WeeklyForecastItem type="wind" value={value} darkMode={darkMode} />
        <WeeklyForecastItem type="humidity" value={value} darkMode={darkMode} />
      </Grid>
    </>
  );
};

export default UnfedForecastItem;
