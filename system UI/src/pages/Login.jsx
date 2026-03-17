import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Auth.css";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const loginUser = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/auth/login", {
      email,
      password
    });

    if(res.data === "Login Success"){

      const userData = { email: email };

      localStorage.setItem("user", JSON.stringify(userData));
        
      if(email === "admin@gmail.com"){
        navigate("/AdminDashboard");
      }
      else{
        navigate("/Dashboard");
      }

    } else {
      alert("Invalid Login");
    }

  } catch (error) {
    alert("Invalid Login");
  }
};

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>Smart Tourist Login</h2>

        <form onSubmit={loginUser}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

        </form>

        {/* REGISTER BUTTON */}
        <p className="register-text">
          Don't have an account?
        </p>

        <button
          className="register-btn"
          onClick={() => navigate("/register")}
        >
          Register Here
        </button>

      </div>

    </div>
  );
}

export default Login;