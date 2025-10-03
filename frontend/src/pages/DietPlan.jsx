import { useEffect, useState, useRef } from "react"; 
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../api/axios";

const DietPlan = () => {
  const theme = useSelector((state) => state.theme.theme); 
  const { state } = useLocation(); 
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const hasFetched = useRef(false);

  // Apply dark mode class to <html>
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    if (hasFetched.current) return; 
    hasFetched.current = true;

    const fetchPlan = async () => {
      try {
        const res = await api.post("/diet/plan", state);
        let dietPlanText = res.data.diet_plan;

        dietPlanText = dietPlanText.replace(/```json|```/g, "").trim();

        let dietPlan;
        try {
          dietPlan = JSON.parse(dietPlanText);
        } catch {
          dietPlan = {
            breakfast: dietPlanText,
            lunch: "",
            dinner: "",
            snacks: "",
          };
        }
        setPlan(dietPlan);
      } catch (err) {
        console.error(err);
        setPlan({
          breakfast: "Error generating plan.",
          lunch: "",
          dinner: "",
          snacks: "",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [state]);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-900 dark:to-black transition-colors duration-300">
        <h2 className="text-2xl font-semibold text-green-800 dark:text-green-300 mb-4">
          Generating your diet plan...
        </h2>
        <div className="flex space-x-2">
          <span className="w-4 h-4 bg-green-700 dark:bg-green-500 rounded-full animate-bounce"></span>
          <span className="w-4 h-4 bg-green-700 dark:bg-green-500 rounded-full animate-bounce animation-delay-200"></span>
          <span className="w-4 h-4 bg-green-700 dark:bg-green-500 rounded-full animate-bounce animation-delay-400"></span>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-900 dark:to-black flex flex-col items-center py-16 px-4 transition-colors duration-300">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6 transition-colors duration-300">
        <h2 className="text-3xl font-extrabold text-green-800 dark:text-green-300 text-center mb-4">
          Your Personalized Diet Plan
        </h2>

        {["breakfast", "lunch", "dinner", "snacks"].map((meal) => (
          <div
            key={meal}
            className="p-4 border rounded-xl bg-green-50 dark:bg-gray-700 hover:bg-green-100 dark:hover:bg-gray-600 transition-colors"
          >
            <h3 className="text-lg font-semibold capitalize mb-1 text-green-800 dark:text-green-300">
              {meal}
            </h3>
            <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-200">
              {plan[meal]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DietPlan;
