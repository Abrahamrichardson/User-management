import React, { useState } from "react";
import "./Layout.css";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="header">
      <div className="hamburger">☰</div>

      <div className="user-info" onClick={() => setOpen(!open)}>
        <img
          src="https://i.pravatar.cc/60"
          alt="profile"
          className="profile-pic"
        />
        <div>
          <strong>User Name</strong>
          <p>Admin</p>
        </div>
      </div>

      {open && (
        <div className="dropdown-menu">
          <div className="dropdown-item">Profile</div>
          <div className="dropdown-item">Log out</div>
        </div>
      )}
    </div>
  );
};

export default Header;
