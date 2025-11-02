import React, { useState, useEffect } from "react";
import { Container, Grid, Box, Typography, IconButton } from "@mui/material";
import { SvgIcon } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { fetchWeatherData } from "./api/OpenWeatherService";
import {
  getTodayForecastWeather,
  getWeekForecastWeather,
} from "./utilities/DataUtils";
import { transformDateFormat } from "./utilities/DatetimeUtils";
import { ALL_DESCRIPTIONS } from "./utilities/DateConstants";

import Search from "./components/Search/Search";
import TodayWeather from "./components/TodayWeather/TodayWeather";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";
import ErrorBox from "./components/Reusable/ErrorBox";
import LoadingBox from "./components/Reusable/LoadingBox";
import UTCDatetime from "./components/Reusable/UTCDatetime";

// Import assets
import logo from "./assets/logo.png";
import { ReactComponent as SplashIcon } from "./assets/splash-icon.svg";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Check localStorage for saved theme preference, default to dark
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  const [todayWeather, setTodayWeather] = useState(null);
  const [todayForecast, setTodayForecast] = useState([]);
  const [weekForecast, setWeekForecast] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  // Save theme preference to localStorage and set body class
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    document.body.className = darkMode ? "dark-mode" : "light-mode";
    // Also set initial class on mount
    if (!document.body.className) {
      document.body.className = darkMode ? "dark-mode" : "light-mode";
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Theme colors
  const themeColors = {
    dark: {
      background: "#121212",
      text: "white",
      textSecondary: "rgba(255,255,255, .85)",
      gradient: "linear-gradient(-35deg, #000428 0%, #004e92)",
    },
    light: {
      background: "#f5f5f5",
      text: "#333",
      textSecondary: "rgba(0,0,0, .85)",
      gradient: "linear-gradient(-35deg, #74b9ff 0%, #0984e3)",
    },
  };

  const currentTheme = darkMode ? themeColors.dark : themeColors.light;

  const searchChangeHandler = async (enteredData) => {
    setError(false);
    const [latitude, longitude] = enteredData.value.split(" ");
    setIsLoading(true);

    const currentDate = transformDateFormat();
    const dt_now = Math.floor(new Date().getTime() / 1000);

    try {
      const [todayWeatherResponse, weekForecastResponse] =
        await fetchWeatherData(latitude, longitude);

      if (
        !todayWeatherResponse ||
        !weekForecastResponse ||
        todayWeatherResponse.cod === "404" ||
        weekForecastResponse.cod === "404"
      ) {
        throw new Error("Failed to fetch weather data");
      }

      // Get today's forecast list using utility function
      const all_today_forecasts_list = getTodayForecastWeather(
        weekForecastResponse,
        currentDate,
        dt_now
      );

      // Get week forecast list using utility function
      const all_week_forecasts_list = getWeekForecastWeather(
        weekForecastResponse,
        ALL_DESCRIPTIONS
      );

      // Transform week forecast data to match WeeklyForecast component structure
      // Note: wind is returned as string from getAverage with isRound=false
      const transformedWeekForecast = all_week_forecasts_list.map((item) => ({
        icon: item.icon,
        description: item.description,
        temp: item.temp,
        clouds: item.clouds,
        wind: typeof item.wind === "string" ? parseFloat(item.wind) : item.wind,
        humidity: item.humidity,
      }));

      setTodayForecast([...all_today_forecasts_list]);

      // Set today weather with city name from search
      setTodayWeather({
        ...todayWeatherResponse,
        city: enteredData.label.split(",")[0], // Extract city name from label
      });

      // Set week forecast with city and transformed list
      setWeekForecast({
        city: enteredData.label.split(",")[0],
        list: transformedWeekForecast,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
      setError(true);
    }

    setIsLoading(false);
  };

  // Splash screen content
  let appContent = (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      sx={{
        width: "100%",
        minHeight: "500px",
      }}
    >
      <SvgIcon
        component={SplashIcon}
        inheritViewBox
        sx={{ fontSize: "140px" }}
      />
      <Typography
        variant="h4"
        component="h4"
        sx={{
          fontSize: "14px",
          color: currentTheme.textSecondary,
          fontFamily: "Poppins",
          textAlign: "center",
          margin: "2rem 0",
          maxWidth: "80%",
        }}
      >
        Explore current weather data and 5-day forecast of more than 200,000
        cities!
      </Typography>
    </Box>
  );

  // Weather data content
  if (todayWeather && todayForecast && weekForecast && !isLoading && !error) {
    appContent = (
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TodayWeather
            data={todayWeather}
            forecastList={todayForecast}
            darkMode={darkMode}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <WeeklyForecast data={weekForecast} darkMode={darkMode} />
        </Grid>
      </Grid>
    );
  }

  // Error state
  if (error) {
    appContent = (
      <ErrorBox
        errorMessage="Something went wrong. Please try again."
        type="error"
        darkMode={darkMode}
      />
    );
  }

  // Loading state
  if (isLoading) {
    appContent = (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          minHeight: "500px",
        }}
      >
        <LoadingBox darkMode={darkMode}>
          <Typography
            variant="h3"
            component="h3"
            sx={{
              fontSize: "14px",
              color: currentTheme.textSecondary,
              fontFamily: "Poppins",
            }}
          >
            Loading...
          </Typography>
        </LoadingBox>
      </Box>
    );
  }

  return (
    <Container
      sx={{
        padding: "2rem 0",
        color: currentTheme.text,
        background: currentTheme.background,
        minHeight: "100vh",
        transition: "background 0.3s ease, color 0.3s ease",
      }}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            sx={{ marginBottom: "1rem" }}
          >
            <Box
              component="img"
              src={logo}
              alt="logo"
              sx={{ height: "30px" }}
            />
            <Box display="flex" alignItems="center" gap={2}>
              <IconButton
                onClick={toggleTheme}
                sx={{
                  color: currentTheme.text,
                  "&:hover": {
                    backgroundColor: darkMode
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.1)",
                  },
                }}
                aria-label="toggle theme"
              >
                {darkMode ? (
                  <LightModeIcon sx={{ fontSize: "24px" }} />
                ) : (
                  <DarkModeIcon sx={{ fontSize: "24px" }} />
                )}
              </IconButton>
              <UTCDatetime darkMode={darkMode} />
            </Box>
          </Box>
          <Search onSearchChange={searchChangeHandler} darkMode={darkMode} />
        </Grid>
        <Grid item xs={12}>
          {appContent}
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;
