import { useEffect, useState } from "react";
import API from "../../services/api";

export default function DashboardOverview() {
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const response =
  await API.get("/admin/stats");

console.log(response.data);
      setStats(response.data.stats);

    } catch (error) {
  console.log(error.response);
}
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) {
    return (
      <h2 className="text-2xl font-bold">
        Loading Dashboard...
      </h2>
    );
  }

  return (
    <div>

      <h1 className="text-3xl font-bold mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500">
            Restaurants
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.totalRestaurants}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500">
            Foods
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.totalFoods}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500">
            Orders
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.totalOrders}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500">
            Revenue
          </h2>

          <p className="text-4xl font-bold mt-3">
            ₹{stats.totalRevenue}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500">
            Pending Orders
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.pendingOrders}
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-gray-500">
            Completed Orders
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.completedOrders}
          </p>
        </div>

      </div>

    </div>
  );
}