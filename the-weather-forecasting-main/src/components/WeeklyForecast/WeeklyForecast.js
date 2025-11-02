import React from "react";
import { Grid } from "@mui/material";
import { getWeekDays } from "../../utilities/DatetimeUtils";
import { weatherIcon } from "../../utilities/IconsUtils";
import WeeklyForecastItem from "./WeeklyForecastItem";
import ErrorBox from "../Reusable/ErrorBox";
import UnfedForecastItem from "./UnfedForecastItem";
import DayWeatherDetails from "./DayWeatherDetails";
import Layout from "../Reusable/Layout";

const WeeklyForecast = ({ data, darkMode = true }) => {
  const forecastDays = getWeekDays();

  const noDataProvided =
    !data ||
    Object.keys(data).length === 0 ||
    !data.list ||
    data.list.length === 0;

  let content = (
    <div style={{ width: "100%" }}>
      <ErrorBox type="error" darkMode={darkMode} />
    </div>
  );

  if (!noDataProvided)
    content = (
      <Grid
        item
        container
        display="flex"
        flexDirection="column"
        xs={12}
        gap="4px"
      >
        {data.list.map((item, idx) => {
          return (
            <Grid
              item
              key={idx}
              xs={12}
              display="flex"
              alignItems="center"
              sx={{
                padding: "2px 0 2px",
                background: darkMode
                  ? "linear-gradient(0deg, rgba(255, 255, 255, .05) 0%, rgba(171, 203, 222, .05) 100%) 0% 0%"
                  : "linear-gradient(0deg, rgba(0, 0, 0, .05) 0%, rgba(116, 185, 255, .1) 100%) 0% 0%",
                boxShadow: darkMode
                  ? "rgba(0, 0, 0, 0.05) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px"
                  : "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -2px",
                borderRadius: "8px",
                transition: "background 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              <DayWeatherDetails
                day={forecastDays[idx]}
                src={weatherIcon(`${item.icon}`)}
                description={item.description}
                darkMode={darkMode}
              />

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
                  value={Math.round(item.temp) + " °C"}
                  darkMode={darkMode}
                />
                <WeeklyForecastItem
                  type="clouds"
                  value={item.clouds + " %"}
                  darkMode={darkMode}
                />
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
                  type="wind"
                  value={item.wind + " m/s"}
                  darkMode={darkMode}
                />
                <WeeklyForecastItem
                  type="humidity"
                  value={item.humidity + " %"}
                  darkMode={darkMode}
                />
              </Grid>
            </Grid>
          );
        })}
        {data.list.length === 5 && (
          <Grid
            item
            xs={12}
            display="flex"
            alignItems="center"
            sx={{
              padding: "2px 0 2px",
              background: darkMode
                ? "linear-gradient(0deg, rgba(255, 255, 255, .05) 0%, rgba(171, 203, 222, .05) 100%) 0% 0%"
                : "linear-gradient(0deg, rgba(0, 0, 0, .05) 0%, rgba(116, 185, 255, .1) 100%) 0% 0%",
              boxShadow: darkMode
                ? "rgba(0, 0, 0, 0.05) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px"
                : "rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -2px",
              borderRadius: "8px",
              transition: "background 0.3s ease, box-shadow 0.3s ease",
            }}
          >
            <UnfedForecastItem
              day={forecastDays[5]}
              value="NaN"
              src={weatherIcon("unknown.png")}
              darkMode={darkMode}
            />
          </Grid>
        )}
      </Grid>
    );

  return (
    <Layout
      title="WEEKLY FORECAST"
      content={content}
      mb=".8rem"
      darkMode={darkMode}
      sx={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
        padding: "3rem 0 0",
      }}
    />
  );
};

export default WeeklyForecast;
