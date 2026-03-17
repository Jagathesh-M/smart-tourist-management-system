import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Bookings.css";


function Bookings() {

  const location = useLocation();
  const navigate = useNavigate();
  const place = location.state;

  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");


  if (!place) {
    return (
      <div className="booking-container">
        <div className="booking-card">
          <h2>No destination selected</h2>
          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

 const handleSubmit = async (e) => {

  e.preventDefault();

  const bookingData = {
    destinationName: place.name,
    location: place.location,
    userEmail: email,
    bookingDate: date
  };

  try {

    await API.post("/bookings", bookingData);

    alert("Booking Confirmed ✅");

    navigate("/dashboard");

  } catch (error) {

    console.log(error);
    alert("Booking Failed ❌");

  }

};

  return (
    <div className="booking-container">

      <div className="booking-card">

        <img src={place.image} alt={place.name} />

        <h2>{place.name}</h2>
        <p>{place.location}</p>

        <form className="booking-form" onSubmit={handleSubmit}>


          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          

          <button type="submit">
            Confirm Booking
          </button>

        </form>

        <button
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          Back
        </button>

      </div>

    </div>
  );
}

export default Bookings;