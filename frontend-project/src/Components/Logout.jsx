// src/Components/Logout.jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosConfig";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logoutUser = async () => {
      try {
        await axios.post("/logout");
        localStorage.removeItem("userId");
        navigate("/login");
      } catch (err) {
        console.error(err);
        alert("Logout failed");
      }
    };

    logoutUser();
  }, [navigate]);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <p className="text-lg font-medium text-gray-700">Logging out...</p>
    </div>
  );
};

export default Logout;