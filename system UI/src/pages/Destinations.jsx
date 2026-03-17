import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Destinations() {

  const [destinations, setDestinations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    const res = await API.get("/destinations");
    setDestinations(res.data);
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>Smart Tourist</h2>

        <ul>
          <li onClick={() => navigate("/dashboard")}>Dashboard</li>

          <li className="active" onClick={() => navigate("/destinations")}>
            Destinations
          </li>

          <li onClick={() => navigate("/bookings")}>Bookings</li>

          <li onClick={() => navigate("/profile")}>Profile</li>
        </ul>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="main-content">

        <h2 className="section-title">All Destinations</h2>

        <div className="cards">

          {destinations.map((dest) => (

            <div className="card" key={dest.id}>

              <img src={dest.image} alt={dest.name} />

              <h3>{dest.name}</h3>

              <p>{dest.location}</p>

              <button
                onClick={() =>
                  navigate("/bookings", { state: dest })
                }
              >
                Book Now
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Destinations;