// import React, { useEffect, useState } from "react";
// import axiosClient from "../api/axiosClient";
// import Navbar from "../components/Navbar";

// import {
//   FaSearch,
//   FaEdit,
//   FaTrash,
//   FaSortAlphaDown,
//   FaSortAlphaUp
// } from "react-icons/fa";
// import { FiEye } from "react-icons/fi";

// import * as XLSX from "xlsx";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable";

// import "./ManageUser.css";

// const UsersPage = () => {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");

//   const [sortField, setSortField] = useState("");
//   const [sortOrder, setSortOrder] = useState("asc");

//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(10);

//   const [editingUser, setEditingUser] = useState(null);
//   const [editForm, setEditForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     state: "",
//     city: "",
//     country: "",
//     address: "",
//     pincode: ""
//   });

//   const [selectedUsers, setSelectedUsers] = useState([]);
//   const [selectAll, setSelectAll] = useState(false);

//   const [detailUser, setDetailUser] = useState(null);

//   // Load Sora font once
//   useEffect(() => {
//     const link = document.createElement("link");
//     link.rel = "stylesheet";
//     link.href =
//       "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap";
//     document.head.appendChild(link);
//   }, []);

//   // Fetch users
//   const fetchUsers = async () => {
//     try {
//       const res = await axiosClient.get("/api/users");
//       setUsers([...res.data].reverse());
//     } catch (err) {
//       console.error("Failed to load users", err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Edit user
//   const handleEditClick = (user) => {
//     setEditingUser(user);
//     setEditForm({
//       name: user.name || "",
//       email: user.email || "",
//       phone: user.phone || "",
//       state: user.state || "",
//       city: user.city || "",
//       country: user.country || "",
//       address: user.address || "",
//       pincode: user.pincode || ""
//     });
//   };

//   const closeModal = () => setEditingUser(null);

//   const handleEditChange = (e) => {
//     setEditForm({ ...editForm, [e.target.name]: e.target.value });
//   };

//   const handleUpdateUser = async (e) => {
//     e.preventDefault();
//     if (!editingUser) return;
//     try {
//       await axiosClient.put(`/api/users/${editingUser._id}`, editForm);
//       await fetchUsers();
//       closeModal();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to update user");
//     }
//   };

//   // Delete single user
//   const handleDeleteUser = async (id) => {
//     if (!window.confirm("Delete this user?")) return;
//     try {
//       await axiosClient.delete(`/api/users/${id}`);
//       await fetchUsers();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete user");
//     }
//   };

//   // Filter by search
//   const filteredUsers = users.filter((u) =>
//     `${u.name} ${u.email} ${u.state} ${u.city}`
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   // Sort
//   const sortedUsers = [...filteredUsers].sort((a, b) => {
//     if (!sortField) return 0;
//     const A = (a[sortField] ?? "").toString().toLowerCase();
//     const B = (b[sortField] ?? "").toString().toLowerCase();
//     return sortOrder === "asc" ? A.localeCompare(B) : B.localeCompare(A);
//   });

//   const changeSort = (field) => {
//     if (sortField === field) {
//       setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
//     } else {
//       setSortField(field);
//       setSortOrder("asc");
//     }
//   };

//   // Select all
//   const handleSelectAll = () => {
//     const newState = !selectAll;
//     setSelectAll(newState);
//     setSelectedUsers(newState ? sortedUsers.map((u) => u._id) : []);
//   };

//   // Select one
//   const handleSelectUser = (id) => {
//     setSelectedUsers((prev) => {
//       if (prev.includes(id)) {
//         const updated = prev.filter((x) => x !== id);
//         setSelectAll(updated.length === sortedUsers.length && updated.length > 0);
//         return updated;
//       } else {
//         const updated = [...prev, id];
//         setSelectAll(updated.length === sortedUsers.length);
//         return updated;
//       }
//     });
//   };

//   // Pagination
//   const indexLast = currentPage * itemsPerPage;
//   const indexFirst = indexLast - itemsPerPage;
//   const currentData = sortedUsers.slice(indexFirst, indexLast);
//   const totalPages = Math.ceil(sortedUsers.length / itemsPerPage) || 1;

//   // Export helpers
//   const getExportData = () =>
//     users.filter((u) => selectedUsers.includes(u._id));

//   const exportCSV = () => {
//     const data = getExportData();
//     if (data.length === 0) return;

//     const headers = ["Name", "Email", "Phone", "State", "City", "Role"];
//     const rows = data.map((u) => [
//       u.name,
//       u.email,
//       u.phone,
//       u.state,
//       u.city,
//       u.role || "User"
//     ]);

//     const csvContent =
//       "data:text/csv;charset=utf-8," +
//       [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

//     const link = document.createElement("a");
//     link.href = encodeURI(csvContent);
//     link.download = "selected-users.csv";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const exportExcel = () => {
//     const data = getExportData();
//     if (data.length === 0) return;

//     const mapped = data.map((u) => ({
//       Name: u.name,
//       Email: u.email,
//       Phone: u.phone,
//       State: u.state,
//       City: u.city,
//       Role: u.role || "User"
//     }));

//     const ws = XLSX.utils.json_to_sheet(mapped);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Users");
//     XLSX.writeFile(wb, "selected-users.xlsx");
//   };

//   const exportPDF = () => {
//     const data = getExportData();
//     if (data.length === 0) return;

//     const doc = new jsPDF();
//     doc.text("Selected User List", 14, 12);

//     const rows = data.map((u) => [
//       u.name,
//       u.email,
//       u.phone,
//       u.state,
//       u.city,
//       u.role || "User"
//     ]);

//     autoTable(doc, {
//       head: [["Name", "Email", "Phone", "State", "City", "Role"]],
//       body: rows,
//       startY: 20
//     });

//     doc.save("selected-users.pdf");
//   };

//   // Bulk delete
//   const handleBulkDeleteClick = async () => {
//     if (selectedUsers.length === 0) return;
//     const ok = window.confirm(
//       `Delete ${selectedUsers.length} selected user(s)?`
//     );
//     if (!ok) return;

//     try {
//       await Promise.all(
//         selectedUsers.map((id) => axiosClient.delete(`/api/users/${id}`))
//       );
//       await fetchUsers();
//       setSelectedUsers([]);
//       setSelectAll(false);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete selected users");
//     }
//   };

//   return (
//     <div>
//       <Navbar />

//       {/* Inline styling for font + rainbow text + selected row */}
//       <style>
//         {`
//           * {
//             font-family: "Sora", sans-serif !important;
//           }

//           /* 🌈 Animated Gradient Text */
//           .colorful-text {
//             background: linear-gradient(
//               90deg,
//               #ff6ec7,
//               #ffcf33,
//               #42a5f5,
//               #d500f9,
//               #ff6ec7
//             );
//             background-size: 400%;
//             -webkit-background-clip: text;
//             color: transparent;
//             font-weight: 700;
//             letter-spacing: 1px;
//             animation: rainbowMove 6s linear infinite;
//           }

//           @keyframes rainbowMove {
//             0% { background-position: 0%; }
//             100% { background-position: 400%; }
//           }

//           /* Selected row highlight */
//           .selected-row {
//             background-color: #ffe0f0 !important;
//             transition: background-color 0.25s ease;
//           }
//           .selected-row:hover {
//             background-color: #ffcee7 !important;
//           }
//         `}
//       </style>

//       <div className="manage-user-wrapper">
//         <div className="breadcrumb-box">
//           <span className="module-name colorful-text">User Module</span>
//           <span className="separator">•</span>
//           <span className="page-name">Manage User</span>
//         </div>

//         <div className="user-card">
//           <h2 className="title colorful-text">Manage User</h2>
//           <p className="subtitle">Use the below table to manage user details</p>

//           {/* Top Bar */}
//           <div className="top-bar">
//             <div className="search-box">
//               <FaSearch className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search user..."
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setCurrentPage(1);
//                 }}
//               />
//             </div>

//             <div className="export-buttons">
//               <button
//                 className={`delete-selected-btn ${
//                   selectedUsers.length === 0 ? "disabled" : ""
//                 }`}
//                 disabled={selectedUsers.length === 0}
//                 onClick={handleBulkDeleteClick}
//               >
//                 Delete Selected
//               </button>

//               <button
//                 className="export-btn"
//                 disabled={selectedUsers.length === 0}
//                 onClick={exportCSV}
//               >
//                 CSV
//               </button>
//               <button
//                 className="export-btn"
//                 disabled={selectedUsers.length === 0}
//                 onClick={exportExcel}
//               >
//                 EXCEL
//               </button>
//               <button
//                 className="export-btn"
//                 disabled={selectedUsers.length === 0}
//                 onClick={exportPDF}
//               >
//                 PDF
//               </button>
//             </div>

//             <select
//               className="page-dropdown"
//               value={itemsPerPage}
//               onChange={(e) => {
//                 setItemsPerPage(Number(e.target.value));
//                 setCurrentPage(1);
//               }}
//             >
//               <option value="10">10 per page</option>
//               <option value="20">20 per page</option>
//               <option value="50">50 per page</option>
//             </select>
//           </div>

//           {/* Table */}
//           <table className="user-table">
//             <thead>
//               <tr>
//                 <th>
//                   <input
//                     type="checkbox"
//                     checked={
//                       sortedUsers.length > 0 &&
//                       selectedUsers.length === sortedUsers.length
//                     }
//                     onChange={handleSelectAll}
//                   />
//                 </th>
//                 <th onClick={() => changeSort("name")} className="sortable">
//                   Name{" "}
//                   {sortField === "name" &&
//                     (sortOrder === "asc" ? (
//                       <FaSortAlphaDown />
//                     ) : (
//                       <FaSortAlphaUp />
//                     ))}
//                 </th>
//                 <th onClick={() => changeSort("email")} className="sortable">
//                   Email{" "}
//                   {sortField === "email" &&
//                     (sortOrder === "asc" ? (
//                       <FaSortAlphaDown />
//                     ) : (
//                       <FaSortAlphaUp />
//                     ))}
//                 </th>
//                 <th onClick={() => changeSort("phone")} className="sortable">
//                   Phone{" "}
//                   {sortField === "phone" &&
//                     (sortOrder === "asc" ? (
//                       <FaSortAlphaDown />
//                     ) : (
//                       <FaSortAlphaUp />
//                     ))}
//                 </th>
//                 <th>State</th>
//                 <th>City</th>
//                 <th>Role</th>
//                 <th>Password</th>
//                 <th>Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {currentData.map((u) => (
//                 <tr
//                   key={u._id}
//                   className={selectedUsers.includes(u._id) ? "selected-row" : ""}
//                 >
//                   <td>
//                     <input
//                       type="checkbox"
//                       checked={selectedUsers.includes(u._id)}
//                       onChange={() => handleSelectUser(u._id)}
//                     />
//                   </td>
//                   <td>{u.name}</td>
//                   <td>{u.email}</td>
//                   <td>{u.phone}</td>
//                   <td>{u.state}</td>
//                   <td>{u.city}</td>
//                   <td>{u.role || "User"}</td>
//                   <td>********</td>

//                   <td className="action-col">
//                     <FiEye
//                       className="view-icon"
//                       onClick={() => setDetailUser(u)}
//                       style={{ cursor: "pointer", fontSize: "20px" }}
//                     />
//                     <FaEdit
//                       className="edit-icon"
//                       onClick={() => handleEditClick(u)}
//                     />
//                     <FaTrash
//                       className="delete-icon"
//                       onClick={() => handleDeleteUser(u._id)}
//                     />
//                   </td>
//                 </tr>
//               ))}

//               {currentData.length === 0 && (
//                 <tr>
//                   <td colSpan="9" className="empty-row">
//                     No users found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>

//           {/* Pagination */}
//           <div className="pagination">
//             <button
//               className="page-btn"
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((p) => p - 1)}
//             >
//               ← Prev
//             </button>

//             <span className="page-info">
//               Page {currentPage} of {totalPages}
//             </span>

//             <button
//               className="page-btn"
//               disabled={currentPage === totalPages || totalPages === 0}
//               onClick={() => setCurrentPage((p) => p + 1)}
//             >
//               Next →
//             </button>
//           </div>
//         </div>

//         {/* User Details Popup */}
//         {detailUser && (
//           <div className="details-modal fade-in">
//             <div className="details-box slide-up">
//               <h3 className="colorful-text">User Details</h3>
//               <div className="details-grid">
//                 <p>
//                   <strong>Name:</strong> {detailUser.name}
//                 </p>
//                 <p>
//                   <strong>Email:</strong> {detailUser.email}
//                 </p>
//                 <p>
//                   <strong>Phone:</strong> {detailUser.phone}
//                 </p>
//                 <p>
//                   <strong>State:</strong> {detailUser.state}
//                 </p>
//                 <p>
//                   <strong>City:</strong> {detailUser.city}
//                 </p>
//                 <p>
//                   <strong>Country:</strong> {detailUser.country}
//                 </p>
//                 <p>
//                   <strong>Address:</strong> {detailUser.address}
//                 </p>
//                 <p>
//                   <strong>Pincode:</strong> {detailUser.pincode}
//                 </p>
//                 <p>
//                   <strong>Role:</strong> {detailUser.role || "User"}
//                 </p>
//               </div>

//               <div className="details-btn-row">
//                 <button
//                   className="details-close-btn"
//                   onClick={() => setDetailUser(null)}
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };

// export default UsersPage;


import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import Navbar from "../components/Navbar";

import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaSortAlphaDown,
  FaSortAlphaUp
} from "react-icons/fa";
import { FiEye } from "react-icons/fi";

import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import "./ManageUser.css";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    city: "",
    country: "",
    address: "",
    pincode: ""
  });

  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const [detailUser, setDetailUser] = useState(null);

  // Load Sora font once
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axiosClient.get("/api/users");
      setUsers([...res.data].reverse());
    } catch (err) {
      console.error("Failed to load users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Edit user
  const handleEditClick = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      state: user.state || "",
      city: user.city || "",
      country: user.country || "",
      address: user.address || "",
      pincode: user.pincode || ""
    });
  };

  const closeModal = () => setEditingUser(null);

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      await axiosClient.put(`/api/users/${editingUser._id}`, editForm);
      await fetchUsers();
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    }
  };

  // Delete single user
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axiosClient.delete(`/api/users/${id}`);
      await fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  // Filter by search
  const filteredUsers = users.filter((u) =>
    `${u.name} ${u.email} ${u.phone} ${u.state} ${u.city} ${u.pincode}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ⭐ UPDATED SORT (supports numbers + strings)
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortField) return 0;

    const A = a[sortField];
    const B = b[sortField];

    // If both values are numbers → numeric sorting
    if (!isNaN(A) && !isNaN(B)) {
      return sortOrder === "asc"
        ? Number(A) - Number(B)
        : Number(B) - Number(A);
    }

    // Else string sorting
    const strA = (A ?? "").toString().toLowerCase();
    const strB = (B ?? "").toString().toLowerCase();

    return sortOrder === "asc"
      ? strA.localeCompare(strB)
      : strB.localeCompare(strA);
  });

  const changeSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Select all
  const handleSelectAll = () => {
    const state = !selectAll;
    setSelectAll(state);
    setSelectedUsers(state ? sortedUsers.map((u) => u._id) : []);
  };

  // Select one
  const handleSelectUser = (id) => {
    setSelectedUsers((prev) => {
      if (prev.includes(id)) {
        const updated = prev.filter((x) => x !== id);
        setSelectAll(updated.length === sortedUsers.length);
        return updated;
      } else {
        const updated = [...prev, id];
        setSelectAll(updated.length === sortedUsers.length);
        return updated;
      }
    });
  };

  // Pagination
  const indexLast = currentPage * itemsPerPage;
  const indexFirst = indexLast - itemsPerPage;
  const currentData = sortedUsers.slice(indexFirst, indexLast);
  const totalPages = Math.ceil(sortedUsers.length / itemsPerPage) || 1;

  // Export helpers
  const getExportData = () =>
    users.filter((u) => selectedUsers.includes(u._id));

  const exportCSV = () => {
    const data = getExportData();
    if (data.length === 0) return;

    const headers = ["Name", "Email", "Phone", "State", "City", "Role"];

    const rows = data.map((u) => [
      u.name,
      u.email,
      u.phone,
      u.state,
      u.city,
      u.role || "User"
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "selected-users.csv";
    link.click();
  };

  const exportExcel = () => {
    const data = getExportData();
    if (data.length === 0) return;

    const mapped = data.map((u) => ({
      Name: u.name,
      Email: u.email,
      Phone: u.phone,
      State: u.state,
      City: u.city,
      Role: u.role || "User"
    }));

    const ws = XLSX.utils.json_to_sheet(mapped);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Users");
    XLSX.writeFile(wb, "selected-users.xlsx");
  };

  const exportPDF = () => {
    const data = getExportData();
    if (data.length === 0) return;

    const doc = new jsPDF();
    doc.text("Selected User List", 14, 12);

    const rows = data.map((u) => [
      u.name,
      u.email,
      u.phone,
      u.state,
      u.city,
      u.role || "User"
    ]);

    autoTable(doc, {
      head: [["Name", "Email", "Phone", "State", "City", "Role"]],
      body: rows,
      startY: 20
    });

    doc.save("selected-users.pdf");
  };

  // Bulk delete
  const handleBulkDeleteClick = async () => {
    if (selectedUsers.length === 0) return;
    const ok = window.confirm(
      `Delete ${selectedUsers.length} selected user(s)?`
    );
    if (!ok) return;

    try {
      await Promise.all(
        selectedUsers.map((id) => axiosClient.delete(`/api/users/${id}`))
      );
      await fetchUsers();
      setSelectedUsers([]);
      setSelectAll(false);
    } catch (err) {
      console.error(err);
      alert("Failed to delete selected users");
    }
  };

  return (
    <div>
      <Navbar />

      {/* Inline styling for font + rainbow text + selected row */}
      <style>
        {`
          * {
            font-family: "Sora", sans-serif !important;
          }

          /* 🌈 Animated Gradient Text */
          .colorful-text {
            background: linear-gradient(
              90deg,
              #ff6ec7,
              #ffcf33,
              #42a5f5,
              #d500f9,
              #ff6ec7
            );
            background-size: 400%;
            -webkit-background-clip: text;
            color: transparent;
            font-weight: 700;
            letter-spacing: 1px;
            animation: rainbowMove 6s linear infinite;
          }

          @keyframes rainbowMove {
            0% { background-position: 0%; }
            100% { background-position: 400%; }
          }

          /* Selected row highlight */
          .selected-row {
            background-color: #ffe0f0 !important;
            transition: background-color 0.25s ease;
          }
          .selected-row:hover {
            background-color: #ffcee7 !important;
          }
        `}
      </style>

      <div className="manage-user-wrapper">
        <div className="breadcrumb-box">
          <span className="module-name colorful-text">User Module</span>
          <span className="separator">•</span>
          <span className="page-name">Manage User</span>
        </div>

        <div className="user-card">
          <h2 className="title colorful-text">Manage User</h2>
          <p className="subtitle">Use the below table to manage user details</p>

          {/* Top Bar */}
          <div className="top-bar">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search user..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="export-buttons">
              <button
                className={`delete-selected-btn ${
                  selectedUsers.length === 0 ? "disabled" : ""
                }`}
                disabled={selectedUsers.length === 0}
                onClick={handleBulkDeleteClick}
              >
                Delete Selected
              </button>

              <button
                className="export-btn"
                disabled={selectedUsers.length === 0}
                onClick={exportCSV}
              >
                CSV
              </button>

              <button
                className="export-btn"
                disabled={selectedUsers.length === 0}
                onClick={exportExcel}
              >
                Excel
              </button>

              <button
                className="export-btn"
                disabled={selectedUsers.length === 0}
                onClick={exportPDF}
              >
                PDF
              </button>
            </div>

            <select
              className="page-dropdown"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value="10">10 per page</option>
              <option value="20">20 per page</option>
              <option value="50">50 per page</option>
            </select>
          </div>

          {/* Table */}
          <table className="user-table">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={
                      sortedUsers.length > 0 &&
                      selectedUsers.length === sortedUsers.length
                    }
                    onChange={handleSelectAll}
                  />
                </th>

                <th onClick={() => changeSort("name")} className="sortable">
                  Name{" "}
                  {sortField === "name" &&
                    (sortOrder === "asc" ? (
                      <FaSortAlphaDown />
                    ) : (
                      <FaSortAlphaUp />
                    ))}
                </th>

                <th onClick={() => changeSort("email")} className="sortable">
                  Email{" "}
                  {sortField === "email" &&
                    (sortOrder === "asc" ? (
                      <FaSortAlphaDown />
                    ) : (
                      <FaSortAlphaUp />
                    ))}
                </th>

                <th onClick={() => changeSort("phone")} className="sortable">
                  Phone{" "}
                  {sortField === "phone" &&
                    (sortOrder === "asc" ? (
                      <FaSortAlphaDown />
                    ) : (
                      <FaSortAlphaUp />
                    ))}
                </th>

                <th>State</th>
                <th>City</th>
                <th>Role</th>
                <th>Password</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((u) => (
                <tr
                  key={u._id}
                  className={selectedUsers.includes(u._id) ? "selected-row" : ""}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(u._id)}
                      onChange={() => handleSelectUser(u._id)}
                    />
                  </td>

                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>{u.state}</td>
                  <td>{u.city}</td>
                  <td>{u.role || "User"}</td>
                  <td>********</td>

                  <td className="action-col">
                    <FiEye
                      className="view-icon"
                      onClick={() => setDetailUser(u)}
                      style={{ cursor: "pointer", fontSize: "20px" }}
                    />
                    <FaEdit
                      className="edit-icon"
                      onClick={() => handleEditClick(u)}
                    />
                    <FaTrash
                      className="delete-icon"
                      onClick={() => handleDeleteUser(u._id)}
                    />
                  </td>
                </tr>
              ))}

              {currentData.length === 0 && (
                <tr>
                  <td colSpan="9" className="empty-row">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              ← Prev
            </button>

            <span className="page-info">
              Page {currentPage} of {totalPages}
            </span>

            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next →
            </button>
          </div>
        </div>

        {/* User Details Popup */}
        {detailUser && (
          <div className="details-modal fade-in">
            <div className="details-box slide-up">
              <h3 className="colorful-text">User Details</h3>
              <div className="details-grid">
                <p><strong>Name:</strong> {detailUser.name}</p>
                <p><strong>Email:</strong> {detailUser.email}</p>
                <p><strong>Phone:</strong> {detailUser.phone}</p>
                <p><strong>State:</strong> {detailUser.state}</p>
                <p><strong>City:</strong> {detailUser.city}</p>
                <p><strong>Country:</strong> {detailUser.country}</p>
                <p><strong>Address:</strong> {detailUser.address}</p>
                <p><strong>Pincode:</strong> {detailUser.pincode}</p>
                <p><strong>Role:</strong> {detailUser.role || "User"}</p>
              </div>

              <div className="details-btn-row">
                <button
                  className="details-close-btn"
                  onClick={() => setDetailUser(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default UsersPage;
