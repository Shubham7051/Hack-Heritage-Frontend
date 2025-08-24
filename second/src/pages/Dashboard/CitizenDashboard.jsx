import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css"; // reuse same CSS

const CitizenDashboard = () => {
  const { accessToken } = useContext(AuthContext);
  const [healthTips, setHealthTips] = useState("");
  const [showTips, setShowTips] = useState(false);
  const [isNgo, setIsNgo] = useState(false); // ✅ Track NGO sharing status

  // ✅ Fetch health tips if toggled
  useEffect(() => {
    if (showTips) fetchHealthTips();
  }, [showTips]);

  // ✅ Fetch current NGO status when component loads
  useEffect(() => {
    fetchIsNgoStatus();
  }, []);

  const fetchIsNgoStatus = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/API/citizen/isngo/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setIsNgo(res.data.isNgo); // backend should return { isNgo: true/false }
    } catch (err) {
      console.error("Error fetching NGO status:", err);
    }
  };

  // ✅ Toggle NGO sharing
  const toggleIsNgo = async () => {
    try {
      const res = await axios.patch(
        "http://127.0.0.1:8000/API/citizen/isNgo/",
        { isNgo: !isNgo },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      // handle both { isNgo: ... } and { data: { isNgo: ... } }
      const updatedStatus = res.data?.isNgo ?? res.data?.data?.isNgo;
      setIsNgo(updatedStatus);
    } catch (err) {
      console.error("Error updating NGO status:", err);
    }
  };

  const fetchHealthTips = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/API/citizen/tips/", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setHealthTips(res.data.health_tips);
    } catch (err) {
      console.error("Error fetching tips:", err);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <h2 className="dashboard-title">Citizen Dashboard</h2>
        <p className="dashboard-sub">
          Welcome! What would you like to do today?
        </p>

        {/* Action Buttons */}
        <div className="dashboard-buttons">
          <Link to="/raise-ticket" className="btn register-btn">
            Raise Virtual Consultancy Ticket
          </Link>
          <Link to="/EmergencyTicket" className="btn login-btn">
            Raise Emergency Ticket
          </Link>
          <button
            onClick={() => setShowTips(!showTips)}
            className="btn register-btn"
          >
            {showTips ? "Hide Health Tips" : "Check Health Tips"}
          </button>
          <Link to="/programs" className="btn login-btn">
            View Active Programs
          </Link>

          {/* ✅ NGO Sharing Toggle */}
          <button onClick={toggleIsNgo} className="btn register-btn">
            {isNgo ? "Stop Sharing with NGO" : "Share Data with NGO"}
          </button>
        </div>

        {/* Health Tips */}
        {showTips && (
          <div className="dashboard-card" style={{ marginTop: "20px" }}>
            <h3>Daily Health Tips</h3>
            <p>{healthTips || "Loading tips..."}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CitizenDashboard;
