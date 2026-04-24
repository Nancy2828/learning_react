import { useEffect, useState } from "react";
import { getCurrentWeatherAxios } from "../services/weatherApiAxios";
const useWeatherAxios = (city) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!city) return;
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const result = await getCurrentWeatherAxios(city);
        setData(result);
        setError(null);
      } catch (err) {
        setError("City not found");
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);

  return { data, loading, error };
};

export default useWeatherAxios;