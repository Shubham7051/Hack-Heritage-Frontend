// src/pages/auth/Logout.jsx
import React from "react";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login"); // redirect to login after logout
  };

  return (
    <button style={{padding: '10px 20px', backgroundColor: "blue", color: "white", borderRadius: "10px", fontWeight: "700", cursor: "pointer"}} onClick={handleLogout}>
      Logout
    </button>
  );
};

export default Logout;
