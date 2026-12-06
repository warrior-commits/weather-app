# Weather App

A simple weather app built with HTML, CSS and JavaScript. Search any city to see its current weather and a 5-day forecast.

**Live demo:** https://warrior-commits.github.io/weather-app/

## Features

- Search for a city by clicking Search or pressing Enter
- Current temperature, humidity, wind speed and "feels like" temperature
- Weather condition with a matching emoji
- 5-day forecast with daily highs and lows
- Error handling for an empty search, an unknown city and no internet connection

## Built with

- HTML and CSS
- JavaScript (`fetch`, `async/await`, DOM manipulation)
- [Open-Meteo API](https://open-meteo.com) (geocoding and weather forecast, no API key needed)

## How it works

1. The city name is sent to the Open-Meteo geocoding API to get its latitude and longitude.
2. Those coordinates are sent to the weather forecast API.
3. The reply is shown on the page, and the weather code is converted into text and an emoji.

## Run it locally

1. Clone the repo: `git clone https://github.com/warrior-commits/weather-app.git`
2. Open `index.html` in your browser (or use Live Server in VS Code).

## What I learned

- Calling APIs and working with JSON
- Using `async/await` and `try/catch`
- Looping over arrays to build the page
- Handling user input and errors

## Screenshot

![Weather App screenshot](screenshot.png)