import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../api/authApi"; 

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");   
    try {
      await forgotPassword({ email });
      navigate("/reset-password", { state: { email } }); 
    } catch (err) {
      setError("Invalid Email"); 
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-10 rounded-xl shadow-lg w-96 transition-colors duration-300">
        <h2 className="text-3xl font-bold mb-6 text-center text-green-900 dark:text-green-300">
          Forgot Password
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

          <button className="bg-green-600 dark:bg-green-700 text-white py-3 rounded-lg shadow hover:bg-green-700 dark:hover:bg-green-800 transition-colors duration-300">
            Send OTP
          </button>

          
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
