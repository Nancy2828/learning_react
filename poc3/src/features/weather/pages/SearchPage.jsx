import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useWeatherAxios from "../hooks/useWeatherAxios";
import WeatherCard from "../components/WeatherCard";
import "./SearchPage.css";

const SearchPage = () => {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [city, setCity] = useState("");
  const { data, loading, error } = useWeatherAxios(city);
  const handleSearch = () => {
    if (!input.trim()) return;
    setCity(input);
  };
  return (
    <div className="search-container">
      <h2 className="search-title">Search Weather</h2>
      <div className="search-actions">
        <button className="back-button" onClick={() => navigate("/details")}>
          ⬅ Back
        </button>
      </div>
      <div className="search-input-group">
        <input
          className="search-input"
          type="text"
          placeholder="Enter city..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="search-button" onClick={handleSearch}>
          Search
        </button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data && <WeatherCard dataforweathercard={data} />}
    </div>
  );
};

export default SearchPage;