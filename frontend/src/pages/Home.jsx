import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { toggleTheme } from "../store/themeSlice";
import { useEffect } from "react";

export default function Home() {
  const token = useSelector((state) => state.auth.token);
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-900 dark:to-black transition-colors duration-300">
      
      <div className="flex-grow flex flex-col justify-center items-center text-center px-4 py-32 relative">
        {token ? (
          <>
            <div className="flex flex-col items-center text-center space-y-6 animate-fadeIn z-10">
              <h1 className="text-5xl md:text-6xl font-extrabold text-green-800 dark:text-green-300 drop-shadow-md">
                Welcome Back! 🌿
              </h1>

              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed">
                Ready to take the next step in your health journey? Let’s create a{" "}
                <span className="font-semibold text-green-700 dark:text-green-400">
                  personalized diet plan <br />
                </span>
                designed just for you! 🥗
              </p>

              <div className="mt-8">
                <Link
                  to="/diet-form"
                  className="px-12 py-4 rounded-full bg-gradient-to-r from-green-600 to-green-700 text-white font-bold text-xl shadow-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                >
                  Create My Diet Plan ➡️
                </Link>
              </div>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-5xl md:text-6xl font-extrabold text-green-800 dark:text-green-300 mb-6 animate-fadeIn">
              Welcome to <span className="text-green-900 dark:text-green-400">NutriAI</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-xl animate-fadeIn delay-200">
              Your AI-powered health companion 🍏. Get personalized diet plans,
              track your fitness, and live healthier every day!
            </p>

            <div className="flex flex-col md:flex-row gap-4">
              <Link
                to="/signup"
                className="px-8 py-3 rounded-full bg-green-700 text-white font-semibold text-lg shadow-lg hover:bg-green-800 transition-all duration-300 transform hover:-translate-y-1"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 rounded-full bg-white dark:bg-gray-800 text-green-700 dark:text-green-300 font-semibold text-lg shadow-lg hover:bg-green-100 dark:hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-1"
              >
                Login
              </Link>
            </div>
          </>
        )}
      </div>

      
      <div className="mt-16 px-4 w-full max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-700 dark:text-green-300 mb-10 text-center">
          How NutriAI Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <h3 className="text-xl font-semibold text-green-800 dark:text-green-300 mb-2">
              Tell Us About You
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Provide your age, gender, weight, and other basic details to get started.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <h3 className="text-xl font-semibold text-green-800 dark:text-green-300 mb-2">
              Get Personalized Diet Plan
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              NutriAI calculates the best diet plan tailored just for your body and goals.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 text-center hover:scale-105 transform transition-transform duration-300">
            <h3 className="text-xl font-semibold text-green-800 dark:text-green-300 mb-2">
              Track & Improve
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Monitor your meals and stay on track to achieve a healthier lifestyle effortlessly.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
