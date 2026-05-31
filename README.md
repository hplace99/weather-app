# Weather Forecasting App

## Overview

This Weather Forecasting App is a React-based web application that allows users to search for weather information by city name. The application uses the OpenWeatherMap API to retrieve real-time weather data and a five-day forecast. Users can view current weather conditions, temperature, humidity, wind speed, and a forecast with weather icons. The application also includes a city map display and supports toggling between Fahrenheit and Celsius.

## Features

* Search weather by city name
* Current weather conditions
* Five-day forecast
* Temperature, humidity, and wind speed display
* Celsius/Fahrenheit toggle
* Interactive city map
* Dynamic weather icons
* Responsive design for desktop and mobile devices
* Weather-based background themes
* Loading animations
* User-friendly error handling

## Technologies Used

### Front-End

* React
* JavaScript (ES6+)
* CSS3
* Vite

### APIs

* OpenWeatherMap API
* Google Maps Embed

## Project Structure

```plaintext
src/
├── components/
│   ├── WeatherApp.jsx
│   ├── SearchBar.jsx
│   ├── WeatherDisplay.jsx
│   ├── Forecast.jsx
│   └── CityMap.jsx
│
├── styles/
│   └── global.css
│
├── App.jsx
└── main.jsx
```

### Component Descriptions

#### WeatherApp.jsx

Main application component responsible for:

* State management
* API requests
* Error handling
* Temperature unit conversion
* Dynamic background changes

#### SearchBar.jsx

Handles user input and weather searches.

#### WeatherDisplay.jsx

Displays current weather conditions including:

* Temperature
* Feels-like temperature
* Humidity
* Wind speed
* Weather conditions

#### Forecast.jsx

Displays a five-day weather forecast including:

* Day of the week
* Date
* High and low temperatures
* Weather descriptions
* Weather icons

#### CityMap.jsx

Displays an embedded map of the searched city using geographic coordinates.

## Installation

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/weather-app.git
cd weather-app
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a file named:

```plaintext
.env
```

Add:

```env
VITE_OPENWEATHER_API_KEY=YOUR_API_KEY_HERE
```

### Start Development Server

```bash
npm run dev
```

The application will be available at:

```plaintext
http://localhost:5173
```

## Deployment

Build the project:

```bash
npm run build
```

Deploy to GitHub Pages:

```bash
npm run deploy
```

## Error Handling

The application provides user-friendly messages for:

* Empty search input
* Invalid city names
* Missing API keys
* Failed API requests
* Rate-limited requests
* Server-side errors

## Future Improvements

* Geolocation support
* Weather alerts
* Hourly forecasts
* Favorite locations
* Dark mode
* Additional weather visualizations

## Author

Hayden Place
