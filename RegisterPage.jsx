import React, { useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    state: "",
    city: "",
    country: "",
    pincode: ""
  });

  const [image, setImage] = useState(null);
  const [saved, setSaved] = useState(false); 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const clearForm = () => {
    setForm({
      name: "",
      email: "",
      phone: "",
      password: "",
      address: "",
      state: "",
      city: "",
      country: "",
      pincode: ""
    });
    setImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.keys(form).forEach((key) => {
      fd.append(key, form[key]);
    });

    if (image) fd.append("profile_image", image);

    try {
      await axiosClient.post("/api/auth/register", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Registered Successfully");

      clearForm();      
      setSaved(true);   
      window.location.reload();

    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="new-user-wrapper">

      {/* Breadcrumb */}
      <div className="page-header">
        <div className="breadcrumb">USER MODULES • New User</div>
      </div>

      <div className="form-card">
        <h2 className="title">New User</h2>
        <p className="subtitle">Use the below form to update your profile</p>

        <form className="user-form" onSubmit={handleSubmit}>
          
          {/* LEFT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Contact No.</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="form-column">
            <div className="form-group">
              <label>Email ID</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>State</label>
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Country</label>
              <input
                name="country"
                value={form.country}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* SAVE/CANCEL */}
          <div className="btn-row">
            <button type="button" className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save
            </button>
          </div>
        </form>

        {/* BACK TO LOGIN — ALWAYS VISIBLE */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <div className="btn-back-container">
            <button
              className="btn-back"
              onClick={() => navigate("/login")}
            >
              Back to Login
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;
