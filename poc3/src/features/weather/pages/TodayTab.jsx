import useWeather from "../hooks/useWeather";
import WeatherCard from "../components/WeatherCard";

const TodayTab = () => {
  const { data, loading, error } = useWeather("Coimbatore");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return data && <WeatherCard dataforweathercard={data} />;
};

export default TodayTab;