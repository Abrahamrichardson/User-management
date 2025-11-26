// import React, { useContext } from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, AuthContext } from "./context/AuthContext";

// import LoginPage from "./pages/LoginPage";
// import RegisterPage from "./pages/RegisterPage";
// import UsersPage from "./pages/UsersPage";
// import Sidebar from "./layout/Sidebar";
// import Header from "./layout/Header";
// import UserDetailsPage from "./pages/UserDetailsPage";


// const PrivateRoute = ({ children }) => {
//   const { token } = useContext(AuthContext);
//   return token ? children : <Navigate to="/login" />;
// };

// // Layout wrapper for logged-in pages
// const AdminLayout = ({ children }) => {
//   return (
//     <div className="admin-layout">
//       <Sidebar />
//       <Header />
//       <div style={{ marginLeft: "250px", marginTop: "80px", padding: "20px" }}>
//         {children}
//       </div>
//     </div>
//   );
// };

// const App = () => {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>

//        {/* Public Route */}
// <Route path="/login" element={<LoginPage />} />

// {/* PUBLIC: Register page */}
// <Route path="/register" element={<RegisterPage />} />

// {/* Protected Routes */}
// <Route
//   path="/users"
//   element={
//     <PrivateRoute>
//       <AdminLayout>
//         <UsersPage />
//       </AdminLayout>
//     </PrivateRoute>
//   }
// />

// <Route path="*" element={<Navigate to="/login" />} />

// <Route path="/user/:id" element={<UserDetailsPage />} />


//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// };

// export default App;



import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UsersPage from "./pages/UsersPage";
import UserDetailsPage from "./pages/UserDetailsPage";

import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";

const PrivateRoute = ({ children }) => {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" />;
};

// Admin layout wrapper
const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">
      <Sidebar />
      <Header />
      <div
        style={{
          marginLeft: "250px",
          marginTop: "80px",
          padding: "20px"
        }}
      >
        {children}
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Users Page */}
          <Route
            path="/users"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <UsersPage />
                </AdminLayout>
              </PrivateRoute>
            }
          />

          {/* Protected User Details Page */}
          <Route
            path="/user/:id"
            element={
              <PrivateRoute>
                <AdminLayout>
                  <UserDetailsPage />
                </AdminLayout>
              </PrivateRoute>
            }
          />

          {/* Default redirect */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
