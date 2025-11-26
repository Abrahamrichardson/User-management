// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import axiosClient from "../api/axiosClient";
// import Navbar from "../components/Navbar";
// import "./UserDetails.css"; // optional styling file

// const UserDetailsPage = () => {
//   const { id } = useParams();
//   const [user, setUser] = useState(null);

//   const fetchUser = async () => {
//     try {
//       const res = await axiosClient.get(`/api/users/${id}`);
//       setUser(res.data);
//     } catch (err) {
//       console.error("Failed to load user details", err);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//   }, [id]);

//   if (!user) {
//     return (
//       <div style={{ padding: "60px", textAlign: "center" }}>
//         <h2>Loading user details...</h2>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <Navbar />

//       <div className="details-wrapper">
//         <div className="details-card">
//           <h2 className="details-title">User Details</h2>

//           <div className="details-grid">

//             <p><strong>Name:</strong> {user.name}</p>
//             <p><strong>Email:</strong> {user.email}</p>
//             <p><strong>Phone:</strong> {user.phone}</p>

//             <p><strong>State:</strong> {user.state}</p>
//             <p><strong>City:</strong> {user.city}</p>
//             <p><strong>Country:</strong> {user.country}</p>

//             <p><strong>Address:</strong> {user.address}</p>
//             <p><strong>Pincode:</strong> {user.pincode}</p>

//             <p><strong>Role:</strong> {user.role || "User"}</p>
//           </div>

//           <Link to="/manage-user" className="back-btn">
//             ← Back
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDetailsPage;




import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import Navbar from "../components/Navbar";
import "./UserDetails.css";

const UserDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const res = await axiosClient.get(`/api/users/${id}`);
      setUser(res.data);
    } catch (err) {
      console.error("Failed to load user details", err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  if (!user) {
    return (
      <div style={{ padding: "60px", textAlign: "center" }}>
        <h2>Loading user details...</h2>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="details-wrapper">
        <div className="details-card">
          <h2 className="details-title">User Details</h2>

          <div className="details-grid">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>State:</strong> {user.state}</p>
            <p><strong>City:</strong> {user.city}</p>
            <p><strong>Country:</strong> {user.country}</p>
            <p><strong>Address:</strong> {user.address}</p>
            <p><strong>Pincode:</strong> {user.pincode}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>

          <button
  type="button"  
  className="back-btn"
  onClick={() => navigate("/users")}
>
  ← Back to Users
</button>


        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
 