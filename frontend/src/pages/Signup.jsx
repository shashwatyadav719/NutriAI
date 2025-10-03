import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser, loginUser } from "../api/authApi";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/authSlice";

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme); 

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const handleUsername = (e) => setUsername(e.target.value);
  const handleEmail = (e) => setEmail(e.target.value);
  const handlePassword = (e) => setPassword(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const signupRes = await signupUser({ username, email, password });
      const loginRes = await loginUser({ email, password });
      if (loginRes.access_token) {
        dispatch(login(loginRes.access_token));
        navigate("/", { replace: true });
      } else {
        console.log("Login failed after signup!");
      }
    } catch (err) {
      console.error(err);
      console.log("Signup or login failed!");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-green-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-10 rounded-xl shadow-lg w-96 transition-colors duration-300">
        <h2 className="text-3xl font-bold mb-6 text-center text-green-900 dark:text-green-300">
          Signup
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={handleUsername}
            className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={handleEmail}
            className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={handlePassword}
            className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
            required
          />
          <button className="bg-green-600 dark:bg-green-700 text-white py-3 rounded-lg shadow hover:bg-green-700 dark:hover:bg-green-800 transition-colors duration-300">
            Signup
          </button>
        </form>
        <p className="text-center mt-4 text-green-700 dark:text-green-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-900 dark:text-green-200 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
