import { Routes, Route,  Navigate } from "react-router-dom";
import WeatherHome from "../features/weather/pages/WeatherHome";
import WeatherDetails from "../features/weather/pages/WeatherDetails";
import SearchPage from "../features/weather/pages/SearchPage";
import LoginPage from "../features/weather/auth/LoginPage";
import TodayTab from "../features/weather/pages/TodayTab";
import TomorrowTab from "../features/weather/pages/TomorrowTab";
import ForecastTab from "../features/weather/pages/ForecastTab";
import ProtectedRoute from "./ProtectedRoute";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><WeatherHome /></ProtectedRoute>} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/details" element={ <WeatherDetails/>}>
        <Route index element={<Navigate to="today" />} />
        <Route path="today" element={<TodayTab />} />
        <Route path="tomorrow" element={<TomorrowTab />} />
        <Route path="forecast" element={<ForecastTab />} />
      </Route>
      <Route path="/search" element={<SearchPage/>} />
    </Routes>
  );
};

export default AppRoutes;