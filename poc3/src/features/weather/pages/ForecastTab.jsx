import useWeather from "../hooks/useWeather";
import WeatherCard from "../components/WeatherCard";

const ForecastTab = () => {
  const { data, forecast } = useWeather("Coimbatore"); // hardcoded city for now

  if (!forecast) return <p>Loading...</p>;

  const grouped = {};

  forecast.list.forEach(item => { // group forecast items by date
    const date = item.dt_txt.split(" ")[0]; // extract date part (YYYY-MM-DD) from dt_txt
    if (!grouped[date]) grouped[date] = []; // initialize array for this date if it doesn't exist
    grouped[date].push(item); // add item to the array for this date
  });

  const daysArray = Object.entries(grouped);

  return (
    <div className="forecast-grid">
      {daysArray.map(([date, items], index) => {
        const midIndex = Math.floor(items.length / 2);
        const midDay = items[midIndex];

        return (
          <div key={index} className="forecast-block">
            <h3>{date}</h3>

            <WeatherCard
              dataforweathercard={{
                name: data.name,
                main: midDay.main,
                weather: midDay.weather,
                wind: midDay.wind
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default ForecastTab;