import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function RevenueChart({ stats }) {

  const data = {
    labels: [
      "Orders",
      "Restaurants",
      "Foods",
      "Pending",
      "Completed",
    ],

    datasets: [
      {
        label: "FoodFlowAI Analytics",
        data: [
          stats.totalOrders,
          stats.totalRestaurants,
          stats.totalFoods,
          stats.pendingOrders,
          stats.completedOrders,
        ],
        backgroundColor: [
          "#2563eb",
          "#22c55e",
          "#eab308",
          "#ef4444",
          "#14b8a6",
        ],
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-5">

        System Analytics

      </h2>

      <Bar data={data} />

    </div>
  );

}