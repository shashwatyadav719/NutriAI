import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import { toggleTheme } from "../store/themeSlice";

export default function Navbar() {
  const token = useSelector((state) => state.auth.token);
  const theme = useSelector((state) => state.theme.theme); 
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <nav className="bg-green-600 dark:bg-gray-900 text-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50 transition-colors duration-300">
      
      <Link
        to="/"
        className="text-2xl font-extrabold hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
      >
        NutriAI
      </Link>

      
      <div className="flex items-center space-x-6 font-medium">
        <Link
          to="/"
          className="hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
        >
          About
        </Link>
        <Link
          to="/"
          className="hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
        >
          Contact
        </Link>

        {token ? (
          <>
            <Link
              to="/dashboard"
              className="hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
            >
              Dashboard
            </Link>

            <Link
              to="/diet-form"
              className="hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
            >
              Diet Plan
            </Link>

            <button
              onClick={() => dispatch(logout())}
              className="hover:text-red-300 transition-colors duration-300"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="hover:text-green-200 dark:hover:text-green-400 transition-colors duration-300"
            >
              Signup
            </Link>
          </>
        )}

        
        <button
          onClick={handleToggle}
          className="px-3 py-1 rounded-full bg-white text-green-700 dark:bg-gray-700 dark:text-yellow-300 font-semibold hover:opacity-90 transition"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </div>
    </nav>
  );
}
