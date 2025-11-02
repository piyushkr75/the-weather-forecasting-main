import { Grid } from "@mui/material";
import React from "react";
import AirConditions from "./AirConditions/AirConditions";
import DailyForecast from "./Forecast/DailyForecast";
import Details from "./Details/Details";

const TodayWeather = ({ data, forecastList, darkMode = true }) => {
  return (
    <Grid container sx={{ padding: "3rem 0rem 0rem" }}>
      <Details data={data} darkMode={darkMode} />
      <AirConditions data={data} darkMode={darkMode} />
      <DailyForecast
        data={data}
        forecastList={forecastList}
        darkMode={darkMode}
      />
    </Grid>
  );
};

export default TodayWeather;
