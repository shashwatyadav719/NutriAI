import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux"; 
import api from "../api/axios";

const Dashboard = () => {
  const theme = useSelector((state) => state.theme.theme); 
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await api.get("/diet/all");
        setPlans(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-900 dark:to-black transition-colors duration-300">
        <h2 className="text-2xl font-semibold text-green-800 dark:text-green-300 mb-4">
          Loading your diet plans...
        </h2>
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="p-4 bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-900 dark:to-black min-h-screen transition-colors duration-300">
        <h2 className="text-2xl font-bold mb-4 text-green-800 dark:text-green-300">
          Your Previous Diet Plans
        </h2>
        <p className="text-gray-700 dark:text-gray-300">No plans found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-200 dark:from-gray-900 dark:to-black flex flex-col items-center py-16 px-4 transition-colors duration-300">
      <div className="w-full max-w-4xl space-y-8">
        <h2 className="text-3xl font-extrabold text-green-800 dark:text-green-300 text-center mb-8">
          Your Previous Diet Plans
        </h2>

        {plans.map((plan, idx) => {
          const planNumber = idx + 1;
          let planObj = {};
          try {
            let cleanedText = plan.plan_text
              .replace(/```json|```/g, "")
              .trim();
            planObj = JSON.parse(cleanedText);
          } catch {
            planObj = {
              breakfast: plan.plan_text,
              lunch: "",
              dinner: "",
              snacks: "",
            };
          }

          return (
            <div
              key={plan.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-6 transition-colors duration-300"
            >
              <h3 className="text-2xl font-semibold text-green-700 dark:text-green-300 mb-4">
                Plan #{planNumber}
              </h3>

              {["breakfast", "lunch", "dinner", "snacks"].map(
                (meal) =>
                  planObj[meal] && (
                    <div
                      key={meal}
                      className="p-4 border rounded-xl bg-green-50 dark:bg-gray-700 hover:bg-green-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <h4 className="text-lg font-semibold capitalize mb-1 text-green-800 dark:text-green-300">
                        {meal}
                      </h4>
                      <p className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                        {planObj[meal]}
                      </p>
                    </div>
                  )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
