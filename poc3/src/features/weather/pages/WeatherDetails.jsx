import { useNavigate, Outlet } from "react-router-dom";
import "./WeatherDetails.css";
import { useAuth } from "../../../context/AuthContext"; 
const WeatherDetails = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  return (
    <div className="details-container">
      <h1 className="details-title">Weather Details</h1>
      <button
        className="back-button"
        onClick={() => navigate("/")}
      > Back to Home
      </button>
      <button
        onClick={() => navigate("/search")}
        className="search-nav-button"
      >
        Search Weather
      </button>
      <button onClick={() => navigate("/login")}>
  Logout
</button>
      <div className="tabs">
        <button onClick={() => navigate("/details/today")}>
          Today
        </button>
        <button onClick={() => navigate("/details/tomorrow")}>
          Tomorrow
        </button>
        <button onClick={() => navigate("/details/forecast")}>
          3–5 Days
        </button>
      </div>
      <Outlet />
    </div>
  );
};

export default WeatherDetails;