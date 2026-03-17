import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {

    try {

      await API.post("/auth/register", {
        email,
        password
      });

      alert("Registration Successful! Please Login");

      navigate("/login");

    } catch (error) {
      alert("Registration Failed");
    }

  };

  return (
    <div className="login-container">

      <h2>Tourist Register</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>

      <p>
        Already have an account?
        <span
          style={{color:"blue", cursor:"pointer"}}
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>

    </div>
  );
}

export default Register;