import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../api/authApi"; // API call to /reset-password
import { useSelector } from "react-redux";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useSelector((state) => state.theme.theme);

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await resetPassword({ email, otp, new_password: newPassword });
      alert("Password reset successfully");
      navigate("/login");
    } catch (err) {
      alert("Failed to reset password");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-10 rounded-xl shadow-lg w-96 transition-colors duration-300">
        <h2 className="text-3xl font-bold mb-6 text-center text-green-900 dark:text-green-300">
          Reset Password
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
            required
          />
          <input
            type="text"
            placeholder="OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
            required
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
            required
          />
          <button className="bg-green-600 dark:bg-green-700 text-white py-3 rounded-lg shadow hover:bg-green-700 dark:hover:bg-green-800 transition-colors duration-300">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
