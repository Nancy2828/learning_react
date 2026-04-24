import { useNavigate } from "react-router-dom";
import "./WeatherHome.css";

const WeatherHome = () => {
  const navigate = useNavigate();
  return (
    <div className="weather-container">
      <h1 className="weather-title">Weather App</h1>
      <p className="weather-subtitle">
        Search and view weather details
      </p>
      <button
        className="weather-button"
        onClick={() => navigate("/details")}
      >
        Go to Details Page
      </button>
    </div>
  );
};

export default WeatherHome;