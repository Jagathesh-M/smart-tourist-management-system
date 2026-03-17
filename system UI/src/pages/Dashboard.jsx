import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const places = [
    {
      id: 1,
      name: "Ooty",
      location: "Tamil Nadu",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Ooty_hills_2.jpg"
    },
    {
      id: 2,
      name: "Munnar",
      location: "Kerala",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/27/Landscape_view_of_Echo_Point_Munnar%2C_Kerela%2C_India.jpg"
    },
    {
      id: 3,
      name: "Kodaikanal",
      location: "Tamil Nadu",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Kodaikanal01.JPG"
    },
    {
      id: 4,
      name: "Mysore Palace",
      location: "Karnataka",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7c/Mysore_palace_front_view_001.jpg"
    },
    {
      id: 5,
      name: "Hampi",
      location: "Karnataka",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Vijaya_Vittala_Temple%2C_Hampi.jpg"
    },
    {
      id: 6,
      name: "Alleppey",
      location: "Kerala",
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2"
    }
  ];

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
          <li onClick={() => navigate("/destinations")}>Destinations</li>
          <li onClick={() => navigate("/bookings")}>Bookings</li>
          <li onClick={() => navigate("/profile")}>Profile</li>
        </ul>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">

        {/* Banner */}
        <div className="welcome-banner">
          <h1>Explore South India 🌴</h1>
          <p>Discover beautiful destinations and plan your perfect trip</p>
        </div>

        {/* Stats */}
        <div className="stats">
          <div className="stat-card">
            <h3>50+</h3>
            <p>Destinations</p>
          </div>

          <div className="stat-card">
            <h3>120+</h3>
            <p>Bookings</p>
          </div>

          <div className="stat-card">
            <h3>5</h3>
            <p>States Covered</p>
          </div>
        </div>

        {/* Destination Cards */}
        <h2 className="section-title">Popular Places</h2>

        <div className="cards">
          {places.map((place) => (
            <div className="card" key={place.id}>
              <img src={place.image || place.imageUrl} alt={place.name} />
              <h3>{place.name}</h3>
              <p>{place.location}</p>

              <button
                onClick={() =>
                  navigate("/bookings", { state: place })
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

export default Dashboard;