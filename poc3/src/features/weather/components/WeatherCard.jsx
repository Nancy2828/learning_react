import "./WeatherCard.css";

const WeatherCard = ({ dataforweathercard }) => {
  const data = dataforweathercard;

  return (
    <div className="weather-card">
      <div className="weather-city">{data.name}</div>

      <div className="weather-temp">
        {Math.round(data.main.temp)}°C 
        {/* //Rounds to nearest integer */}
      </div>

      <div className="weather-desc">
        {data.weather[0].description} 
        {/* // Get the weather description from the first item in the weather array */}
      </div>

      <div className="weather-extra">
        <span>Humidity: {data.main.humidity}%</span>
        <span>Wind: {data.wind.speed} m/s</span>
      </div>
    </div>
  );
};
export default WeatherCard;