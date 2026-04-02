import React, { useState, useEffect } from 'react';

// Maps open-meteo weather codes to an emoji and description
const getWeatherDetails = (code) => {
  if (code === 0) return { emoji: '☀️', desc: 'Clear sky' };
  if (code === 1 || code === 2 || code === 3) return { emoji: '⛅', desc: 'Partly cloudy' };
  if (code === 45 || code === 48) return { emoji: '🌫️', desc: 'Fog' };
  if (code >= 51 && code <= 57) return { emoji: '🌧️', desc: 'Drizzle' };
  if (code >= 61 && code <= 67) return { emoji: '☔', desc: 'Rain' };
  if (code >= 71 && code <= 77) return { emoji: '❄️', desc: 'Snow' };
  if (code >= 80 && code <= 82) return { emoji: '🌦️', desc: 'Rain showers' };
  if (code >= 85 && code <= 86) return { emoji: '🌨️', desc: 'Snow showers' };
  if (code >= 95 && code <= 99) return { emoji: '⛈️', desc: 'Thunderstorm' };
  
  return { emoji: '🌍', desc: 'Unknown' };
};

const WeatherWidget = () => {
  // We use state to hold the weather data. Initially it's null because we haven't fetched it yet.
  const [weatherData, setWeatherData] = useState(null);
  
  // States to handle "loading" and "error" scenarios
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect lets us run a function when the component first appears.
  useEffect(() => {
    // This function fetches data from the internet
    const fetchWeather = async () => {
      try {
        // Fetch weather for Guwahati, India (Latitude: 26.18, Longitude: 91.74)
        // using the free Open-Meteo API
        const response = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=26.1844&longitude=91.7458&current=temperature_2m,weather_code&timezone=auto'
        );
        
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setWeatherData(data);
        setLoading(false); // Done loading
      } catch (err) {
        setError(err.message);
        setLoading(false); // Stop loading even if there's an error
      }
    };

    fetchWeather(); // Call the function we just defined
  }, []); // The empty array ensures this only runs once on load

  if (loading) {
    return (
      <div className="flex items-center justify-center p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-xl h-32 w-64 animate-pulse">
        <p className="text-slate-400">Loading weather...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-xl h-32 w-64 text-center">
        <p className="text-red-400 text-sm">Failed to load weather: {error}</p>
      </div>
    );
  }

  // Extract the specific details we need from the API response
  const currentTemp = weatherData?.current?.temperature_2m;
  const weatherCode = weatherData?.current?.weather_code;
  const details = getWeatherDetails(weatherCode);

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-xl w-64 transition-transform hover:scale-[1.02]">
      <div className="flex items-center space-x-4">
        <span className="text-5xl" role="img" aria-label={details.desc}>
          {details.emoji}
        </span>
        <div className="flex flex-col">
          <span className="text-4xl font-bold text-white">
            {currentTemp}<span className="text-xl text-slate-400">°C</span>
          </span>
          <span className="text-slate-300 text-sm font-medium">Guwahati</span>
        </div>
      </div>
      <p className="text-slate-400 mt-2 capitalize">{details.desc}</p>
    </div>
  );
};

export default WeatherWidget;
