import { useAuth } from "../../context/useAuth";
import DoctorDashboard from "./DoctorDashboard";
import WorkerDashboard from "./WorkerDashboard";
import NGODashboard from "./NGODashboard";
import CitizenDashboard from "./CitizenDashboard";
import Logout from "../auth/Logout";
import { useNavigate } from "react-router-dom";
import "./CitizenDashboard";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen">
      {!user ? (
        // Landing page when no user is logged in
        <>
          {/* ✅ Admin Mail at Top Right */}
          <div className="absolute top-4 right-6 z-20 text-white font-semibold">
            Admin:{" "}
            <a
              href="mailto:shubhamkumarskh2020@gmail.com"
              className="underline hover:text-gray-300"
            >
              shubhamkumarskh2020@gmail.com
            </a>
          </div>

          <div className="absolute z-10 w-full h-screen bg-transparent flex flex-col items-center justify-center text-black gap-8">
            <div className="flex flex-col gap-3 items-center">
              <h1 className="text-7xl text-white font-semibold">
                Welcome to HealthConnect
              </h1>
              <p className="text-gray-200 font-semibold">
                Connecting Citizens, Doctors, NGOs, and Workers in one platform.
              </p>
            </div>
            <div className="flex gap-10">
              <button
                className="btn register-btn"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
              <button
                className="btn login-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </div>

          <div className="area">
            <ul className="circles">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
            </ul>
          </div>
        </>
      ) : (
        // Dashboard when logged in
        <div className="w-full h-screen">
          <nav
            className="w-full h-[80px] flex items-center justify-between absolute z-30 bg-white"
            style={{ padding: "0 70px" }}
          >
            <h2 className="text-xl font-semibold">HealthConnect</h2>
            <div className="flex items-center gap-7">
              <h2 className="text-xl">
                Welcome, <span className="font-semibold">{user.first_name}</span>
              </h2>

              <Logout />
            </div>
          </nav>

          <main className="dashboard-main">
            {user.user_type === "citizen" && <CitizenDashboard />}
            {user.user_type === "doctor" && <DoctorDashboard />}
            {user.user_type === "worker" && <WorkerDashboard />}
            {user.user_type === "ngo" && <NGODashboard />}
          </main>

          <div className="area">
            <ul className="circles">
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
              <li></li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
