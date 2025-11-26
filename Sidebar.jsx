


// import React, { useState } from "react";
// import "./Layout.css";
// import {
//   FaTachometerAlt,
//   FaUsers,
//   FaBook,
//   FaUserCheck,
//   FaClipboardList,
//   FaUserTie,
//   FaMoneyBill,
//   FaChartPie,
//   FaChevronDown,
//   FaChevronUp
// } from "react-icons/fa";

// const Sidebar = () => {
//   const [openMenu, setOpenMenu] = useState(null);

//   const toggleMenu = (menu) => {
//     setOpenMenu(openMenu === menu ? null : menu);
//   };

//   return (
//     <div className="sidebar">
//       <h2 className="sidebar-title">Nschool</h2>

//       <ul className="menu">

//         <li>
//           <FaTachometerAlt /> Dashboard
//         </li>

//         {/* USER MODULE */}
//         <li className="dropdown" onClick={() => toggleMenu("user")}>
//           <div className="dropdown-title">
//             <FaUsers /> User Module
//             {openMenu === "user" ? <FaChevronUp /> : <FaChevronDown />}
//           </div>

//           {openMenu === "user" && (
//             <ul className="submenu">
//               <li>New User</li>
//               <li>Manage User</li>
//             </ul>
//           )}
//         </li>

//         {/* COURSE MODULE */}
//         <li className="dropdown" onClick={() => toggleMenu("course")}>
//           <div className="dropdown-title">
//             <FaBook /> Course
//             {openMenu === "course" ? <FaChevronUp /> : <FaChevronDown />}
//           </div>

//           {openMenu === "course" && (
//             <ul className="submenu">
//               <li>Add Course</li>
//               <li>Manage Course</li>
//             </ul>
//           )}
//         </li>

//         {/* ENQUIRY */}
//         <li className="dropdown" onClick={() => toggleMenu("enquiry")}>
//           <div className="dropdown-title">
//             <FaUserCheck /> Enquiry
//             {openMenu === "enquiry" ? <FaChevronUp /> : <FaChevronDown />}
//           </div>

//           {openMenu === "enquiry" && (
//             <ul className="submenu">
//               <li>New Enquiry</li>
//               <li>Manage Enquiry</li>
//             </ul>
//           )}
//         </li>

//         {/* ENROLLMENT */}
//         <li className="dropdown" onClick={() => toggleMenu("enroll")}>
//           <div className="dropdown-title">
//             <FaClipboardList /> Enrollment
//             {openMenu === "enroll" ? <FaChevronUp /> : <FaChevronDown />}
//           </div>

//           {openMenu === "enroll" && (
//             <ul className="submenu">
//               <li>New Enrollment</li>
//               <li>Manage Enrollment</li>
//             </ul>
//           )}
//         </li>

//         <li><FaUserTie /> Staff</li>
//         <li><FaMoneyBill /> Payment</li>
//         <li><FaChartPie /> Report</li>
//       </ul>
//     </div>
//   );
// };

// export default Sidebar;

import React from "react";
import "./Layout.css";
import {
  FaTachometerAlt,
  FaUsers,
  FaBook,
  FaUserCheck,
  FaClipboardList,
  FaUserTie,
  FaMoneyBill,
  FaChartPie
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Nschool</h2>

      <ul className="menu">

        <li>
          <FaTachometerAlt /> Dashboard
        </li>

        <li>
          <FaUsers /> User Module
        </li>

        <li>
          <FaBook /> Course
        </li>

        <li>
          <FaUserCheck /> Enquiry
        </li>

        <li>
          <FaClipboardList /> Enrollment
        </li>

        <li>
          <FaUserTie /> Staff
        </li>

        <li>
          <FaMoneyBill /> Payment
        </li>

        <li>
          <FaChartPie /> Report
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
