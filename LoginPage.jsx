

import React, { useState, useContext } from "react";
import axiosClient from "../api/axiosClient";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axiosClient.post("/api/auth/login", form);
      login(res.data.token);
      navigate("/users");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="login-wrapper">
      {/* background waves */}
      <div className="bg-shape bg-left" />
      <div className="bg-shape bg-right" />

      <div className="login-card">
        {/* LEFT SIDE */}
        <div className="login-left">
          <div className="logo-box">
            <h1 className="logo-title">Nschool</h1>
            <h6 className="logo-subtitle">Academy</h6>
            
          </div>

          <div className="illustration-box">
            <div className="monitor">
              <div className="monitor-screen">
                <div className="user-icon" />
                <div className="lock-icon" />
              </div>
              <div className="monitor-stand" />
            </div>
            <div className="shield" />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <div className="section-line" />
          <h3 className="login-title">Log in as a admin user</h3>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label className="field-label" htmlFor="email">
                User Name
              </label>
              <input
                id="email"
                type="text"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="field-input"
                placeholder="User Name"
              />
            </div>

            <div className="form-group">
              <label className="field-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="field-input"
                placeholder="Password"
              />
            </div>

            {/* <button type="submit" className="login-btn">
              Log in
            </button>

            <p className="register-text">
  Don’t have an account?{" "}
  <span className="register-link" onClick={() => navigate("/register")}>
    Create New User
  </span>
</p> */}

<button type="submit" className="login-btn">
  Log in
</button>

<button
  type="button"
  className="register-btn"
  onClick={() => navigate("/register")}
>
  Create New User
</button>


          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
