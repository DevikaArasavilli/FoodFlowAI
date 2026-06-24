import { useEffect, useState } from "react";
import API from "../../services/api";
import RevenueChart from "./RevenueChart";
import OrderStatusChart from "./OrderStatusChart";

export default function Analytics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await API.get("/admin/stats");
      setStats(response.data.stats);
    } catch (error) {
      console.error(error);
    }
  };

  if (!stats) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold">
          Loading Analytics...
        </h2>
      </div>
    );
  }

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Analytics Dashboard
        </h1>

        <button
          onClick={fetchStats}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Refresh
        </button>
      </div>

      {/* Top Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-blue-100 rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold">
            Revenue
          </h2>

          <p className="text-3xl font-bold mt-2">
            ₹{stats.totalRevenue}
          </p>
        </div>

        <div className="bg-green-100 rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold">
            Orders
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalOrders}
          </p>
        </div>

        <div className="bg-yellow-100 rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold">
            Restaurants
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalRestaurants}
          </p>
        </div>

      </div>

      {/* Bottom Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">

        <div className="bg-purple-100 rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold">
            Foods
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.totalFoods}
          </p>
        </div>

        <div className="bg-red-100 rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold">
            Pending Orders
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.pendingOrders}
          </p>
        </div>

        <div className="bg-emerald-100 rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold">
            Completed Orders
          </h2>

          <p className="text-3xl font-bold mt-2">
            {stats.completedOrders}
          </p>
        </div>

      </div>

      {/* Charts */}

      <RevenueChart stats={stats} />

      <OrderStatusChart stats={stats} />

    </div>
  );
}