const GEO_API_URL = "https://wft-geo-db.p.rapidapi.com/v1/geo";
const WEATHER_API_URL = "https://api.openweathermap.org/data/2.5";

const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
const GEO_API_KEY = process.env.REACT_APP_GEO_API_KEY;

// Validate that API keys are set
if (!WEATHER_API_KEY) {
  console.error(
    "REACT_APP_WEATHER_API_KEY is not set in environment variables"
  );
} else {
  console.log("Weather API key loaded successfully");
}

if (!GEO_API_KEY) {
  console.error("REACT_APP_GEO_API_KEY is not set in environment variables");
} else {
  console.log("Geo API key loaded successfully");
}

const GEO_API_OPTIONS = {
  method: "GET",
  headers: {
    "X-RapidAPI-Key": GEO_API_KEY,
    "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
  },
};

// Fetch current and forecast weather data
export async function fetchWeatherData(lat, lon) {
  try {
    const [weatherResponse, forecastResponse] = await Promise.all([
      fetch(
        `${WEATHER_API_URL}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      ),
      fetch(
        `${WEATHER_API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      ),
    ]);

    const weatherData = await weatherResponse.json();
    const forecastData = await forecastResponse.json();

    return [weatherData, forecastData];
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return [null, null];
  }
}

// Fetch city suggestions based on input
export async function fetchCities(input) {
  if (!GEO_API_KEY) {
    console.error("GEO_API_KEY is not set in environment variables");
    return null;
  }

  try {
    // If no input, fetch popular cities by querying with common prefixes
    if (!input || input.trim() === "") {
      // Fetch popular cities by querying multiple popular city prefixes
      const popularPrefixes = [
        "New York",
        "London",
        "Tokyo",
        "Paris",
        "Sydney",
      ];

      // Fetch cities for each popular prefix
      const fetchPromises = popularPrefixes.map(async (prefix) => {
        try {
          const url = `${GEO_API_URL}/cities?minPopulation=100000&namePrefix=${encodeURIComponent(
            prefix
          )}&limit=5`;
          const response = await fetch(url, GEO_API_OPTIONS);

          if (response.ok) {
            const data = await response.json();
            if (data.data && Array.isArray(data.data)) {
              return data.data;
            }
          }
        } catch (error) {
          console.error(`Error fetching cities for ${prefix}:`, error);
        }
        return [];
      });

      const results = await Promise.all(fetchPromises);
      // Flatten and deduplicate cities
      const cityMap = new Map();
      results.flat().forEach((city) => {
        const key = `${city.name}_${city.countryCode}`;
        if (!cityMap.has(key)) {
          cityMap.set(key, city);
        }
      });

      return { data: Array.from(cityMap.values()) };
    }

    // Fetch cities based on input
    const url = `${GEO_API_URL}/cities?minPopulation=10000&namePrefix=${encodeURIComponent(
      input
    )}`;
    console.log("Fetching cities from:", url);

    const response = await fetch(url, GEO_API_OPTIONS);

    // Check if response is ok
    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `API Error: ${response.status} ${response.statusText}`,
        errorText
      );
      return null;
    }

    const data = await response.json();
    console.log("API Response:", data);

    // Check if API returned an error
    if (data.errors) {
      console.error("API returned error:", data.errors);
      return null;
    }

    // The API returns { data: [...] } structure
    // Return the full data object if it has a data property, otherwise return as is
    if (data.data && Array.isArray(data.data)) {
      return data;
    }

    // If data structure is different, try to handle it
    if (Array.isArray(data)) {
      return { data };
    }

    console.warn("Unexpected API response structure:", data);
    return null;
  } catch (error) {
    console.error("Error fetching city list:", error);
    return null;
  }
}
