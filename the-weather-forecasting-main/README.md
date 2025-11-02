# Weather Forecasting App

A modern, responsive weather forecasting web application built with React. Get current weather conditions and 5-day forecasts for over 200,000 cities worldwide.

## Features

- 🌍 **Search 200,000+ Cities**: Search and get weather data for cities worldwide
- 🌤️ **Current Weather**: Real-time weather conditions including temperature, humidity, wind speed, and cloud coverage
- 📅 **5-Day Forecast**: Detailed weekly weather forecast with daily predictions
- 🌙 **Dark/Light Mode**: Toggle between dark and light themes with theme persistence
- 📍 **Popular Cities**: Quick access to popular cities when searching
- 📊 **Air Conditions**: Detailed air condition metrics including humidity, wind, and cloud coverage
- ⏰ **UTC DateTime**: Real-time UTC date and time display
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **React** - UI library
- **Material-UI (MUI)** - Component library for styling
- **OpenWeatherMap API** - Weather data provider
- **GeoDB Cities API** - City search and location data
- **React Select Async Paginate** - Async search component

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenWeatherMap API key
- RapidAPI key (for GeoDB Cities API)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd the-weather-forecasting-main
```

2. Install dependencies:

```bash
npm install
```

## Configuration

1. Create a `.env` file in the root directory:

```bash
REACT_APP_WEATHER_API_KEY=your_openweather_api_key
REACT_APP_GEO_API_KEY=your_rapidapi_key
```

2. Get your API keys:
   - **OpenWeatherMap API Key**: Sign up at [OpenWeatherMap](https://openweathermap.org/api) and get your free API key
   - **RapidAPI Key**: Sign up at [RapidAPI](https://rapidapi.com/) and subscribe to the GeoDB Cities API

## Running the Application

1. Start the development server:

```bash
npm start
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

The app will automatically reload when you make changes to the code.

## Available Scripts

- `npm start` - Starts the development server
- `npm test` - Launches the test runner
- `npm run build` - Creates an optimized production build

## Project Structure

```
the-weather-forecasting-main/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── api/
│   │   └── OpenWeatherService.js    # API service for weather and city data
│   ├── assets/
│   │   ├── icons/                   # Weather icons
│   │   ├── logo.png
│   │   └── ...
│   ├── components/
│   │   ├── Reusable/                # Reusable UI components
│   │   ├── Search/                  # City search component
│   │   ├── TodayWeather/            # Current weather display
│   │   └── WeeklyForecast/          # Weekly forecast component
│   ├── utilities/
│   │   ├── DataUtils.js             # Data transformation utilities
│   │   ├── DatetimeUtils.js          # Date/time utilities
│   │   ├── DateConstants.js          # Date constants
│   │   └── IconsUtils.js             # Icon utilities
│   ├── App.js                        # Main application component
│   └── index.js                      # Application entry point
├── .env                              # Environment variables (not committed)
├── .gitignore
├── package.json
└── README.md
```

## Usage

1. **Search for a City**:

   - Click on the search bar
   - Start typing a city name
   - Select a city from the dropdown suggestions
   - Popular cities are suggested when the search is empty

2. **View Weather Data**:

   - Current weather conditions are displayed on the left
   - 5-day forecast is shown on the right
   - Detailed air conditions are available in the current weather section

3. **Toggle Theme**:
   - Click the sun/moon icon in the top-right corner
   - Your theme preference is saved in localStorage

## API Usage

The app uses two main APIs:

1. **OpenWeatherMap API**:

   - Current weather endpoint
   - 5-day forecast endpoint

2. **GeoDB Cities API** (via RapidAPI):
   - City search and autocomplete
   - Location data (latitude/longitude)

## Environment Variables

Make sure to set the following environment variables in your `.env` file:

- `REACT_APP_WEATHER_API_KEY` - Your OpenWeatherMap API key
- `REACT_APP_GEO_API_KEY` - Your RapidAPI key for GeoDB Cities

**Note**: Environment variables must be prefixed with `REACT_APP_` to be accessible in the React app.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

## Contributing

Contributions, issues, and feature requests are welcome!

## Support

For issues or questions, please open an issue in the repository.

---

Made with ❤️ using React and Material-UI
