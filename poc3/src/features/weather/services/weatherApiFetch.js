const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
console.log("API KEY:", API_KEY);
const BASE_URL = "https://api.openweathermap.org/data/2.5";
// today data
export const getCurrentWeather = async (city) => {
  try {
    const res = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch weather");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("API ERROR:", error);
    throw error;
  }
};
//2maro data
export const getForecastWeather = async (city) => {
  try {
    const res = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!res.ok) {
      throw new Error("Failed to fetch forecast");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("FORECAST API ERROR:", error);
    throw error;
  }
};