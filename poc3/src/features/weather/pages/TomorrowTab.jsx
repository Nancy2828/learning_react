import useWeather from "../hooks/useWeather";
import WeatherCard from "../components/WeatherCard";

const TomorrowTab = () => {
  const { data, forecast } = useWeather("Coimbatore"); // hardcoded city for now
  if (!forecast) return <p>Loading...</p>;
  const tomorrowDate = new Date(); // get today's date
  tomorrowDate.setDate(tomorrowDate.getDate() + 1); // add 1 day to get tomorrow's date
  const tomorrowStr = tomorrowDate.toISOString().split("T")[0]; // format as YYYY-MM-DD
  const tomorrowList = forecast.list.filter(item =>
    item.dt_txt.includes(tomorrowStr)
  ); // filter forecast list for items that match tomorrow's date
  const formatTime = (dt_txt) => { // function to convert "YYYY-MM-DD HH:MM:SS" to "H:MM AM/PM"
    const time = dt_txt.split(" ")[1]; // get the time part (HH:MM:SS)
    const [hour, minute] = time.split(":"); // split into hour and minute
    let h = parseInt(hour); // convert hour to integer
    const ampm = h >= 12 ? "PM" : "AM"; // determine AM/PM
    h = h % 12 || 12; 
    return `${h}:${minute} ${ampm}`; // format as H:MM AM/PM
  };
  return (
    <div className="horizontal-scroll">
      {tomorrowList.map((item, index) => (
        <div key={index} className="forecast-block">
          <p className="time-text">{formatTime(item.dt_txt)}</p>
          <WeatherCard
            dataforweathercard={{
              name: data.name,
              main: item.main,
              weather: item.weather,
              wind: item.wind
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default TomorrowTab;