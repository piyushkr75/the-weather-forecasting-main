import React from "react";
import { Grid } from "@mui/material";
import { getDayMonthFromDate } from "../../../utilities/DatetimeUtils";
import { weatherIcon } from "../../../utilities/IconsUtils";
import ErrorBox from "../../Reusable/ErrorBox";
import CityDateDetail from "./CityDateDetail";
import TemperatureWeatherDetail from "./TemperatureWeatherDetail";
import WeatherIconDetail from "./WeatherIconDetail";
import Layout from "../../Reusable/Layout";

const dayMonth = getDayMonthFromDate();

const Details = ({ data, darkMode = true }) => {
  const noDataProvided =
    !data || Object.keys(data).length === 0 || data.cod === "404";

  let content = <ErrorBox flex="1" type="error" darkMode={darkMode} />;

  if (!noDataProvided)
    content = (
      <>
        <Grid
          item
          xs={4}
          sx={{
            height: "80px",
          }}
        >
          <CityDateDetail
            city={data.city}
            date={dayMonth}
            darkMode={darkMode}
          />
        </Grid>
        <Grid
          item
          xs={4}
          sx={{
            height: "80px",
          }}
        >
          <TemperatureWeatherDetail
            temperature={data.main.temp}
            description={data.weather[0].description}
            darkMode={darkMode}
          />
        </Grid>
        <Grid
          item
          xs={4}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "80px",
          }}
        >
          <WeatherIconDetail
            src={weatherIcon(`${data.weather[0].icon}.png`)}
            darkMode={darkMode}
          />
        </Grid>
      </>
    );

  return (
    <Layout title="CURRENT WEATHER" content={content} darkMode={darkMode} />
  );
};

export default Details;
