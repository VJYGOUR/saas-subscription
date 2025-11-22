import { useState } from "react";
import { useAuth } from "../utils/AuthContext";
import { useNavigate } from "react-router-dom";

const priceData = [
  {
    tier: "Basic",
    monthly: 19,
    yearly: 199,
    serviceOne: "500 GB Storage",
    serviceTwo: "500 GB Storage",
    serviceThree: "500 GB Storage",
  },
  {
    tier: "Professional",
    monthly: 24,
    yearly: 249,
    serviceOne: "1 TB Storage",
    serviceTwo: "5 Users Allowed",
    serviceThree: "Send up to 10GB",
  },
  {
    tier: "Master",
    monthly: 39,
    yearly: 399,
    serviceOne: "2 TB Storage",
    serviceTwo: "10 Users Allowed",
    serviceThree: "Send up to 20GB",
  },
];

const Pricing = () => {
  const [isMonthly, setIsMonthly] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = (): void => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <button
        onClick={handleLogout}
        className="w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
      >
        <span className="text-xl">🚪</span>
        <span className="font-medium">Logout</span>
      </button>
      {/* Toggle */}
      <h1 className="text-center my-8 text-3xl text-midnight font-mont font-bold  text-gray-500">
        Our Pricing {user?.name}
      </h1>
      <div className="flex items-center font-mont gap-4 justify-center mt-10">
        <span>Annually</span>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={isMonthly}
            onChange={() => setIsMonthly(!isMonthly)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition"></div>
          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>
        </label>

        <span>Monthly</span>
      </div>

      {/* Pricing Cards */}
      <main className="flex flex-wrap justify-center items-center min-h-screen gap-6">
        {priceData.map((curr, i) => {
          const isMiddle = i === 1;

          return (
            <div
              key={i}
              className={`
                flex flex-col gap-6 divide-y divide-gray-300 
                items-center justify-center pt-8 pb-12 w-full max-w-sm rounded-xl
                ${
                  isMiddle
                    ? "text-white bg-gradient-to-r from-[hsl(237,73%,79%)] to-[hsl(238,63%,64%)]"
                    : "bg-white text-gray-700 border-gray-300"
                }
              `}
            >
              <span className="font-bold">{curr.tier}</span>

              <span className="text-[3.5rem] font-extrabold pb-4">
                ${isMonthly ? curr.monthly : curr.yearly}
              </span>

              <span className="pb-4 font-bold">{curr.serviceOne}</span>
              <span className="pb-4 font-bold">{curr.serviceTwo}</span>
              <span className="pb-4 font-bold">{curr.serviceThree}</span>

              <button
                className={`
                  font-bold px-14 rounded-lg py-3 transition
                  ${
                    isMiddle
                      ? "bg-white text-blue-600"
                      : "text-white bg-gradient-to-r from-[hsl(237,73%,79%)] to-[hsl(238,63%,64%)]"
                  }
                `}
              >
                Learn More
              </button>
            </div>
          );
        })}
      </main>
    </>
  );
};

export default Pricing;
