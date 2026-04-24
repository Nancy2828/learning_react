import { useEffect, useState } from "react";
import { getCurrentWeather, getForecastWeather } from "../services/weatherApiFetch";
const useWeather = (city) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [forecast, setForecast] = useState(null);
  useEffect(() => {
    if (!city) return;
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getCurrentWeather(city);
        const forecastResult = await getForecastWeather(city);
        setData(result);
        setForecast(forecastResult);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);
  return { data, loading, error,forecast };
};

export default useWeather;