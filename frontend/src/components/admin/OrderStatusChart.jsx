import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

export default function OrderStatusChart({ stats }) {
  const data = {
    labels: ["Pending", "Completed"],
    datasets: [
      {
        label: "Order Status",
        data: [
          stats.pendingOrders,
          stats.completedOrders,
        ],
        backgroundColor: [
          "#f59e0b",
          "#22c55e",
        ],
        borderColor: [
          "#ffffff",
          "#ffffff",
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-2xl font-bold mb-5">
        Order Status
      </h2>

      <Pie
        data={data}
        options={options}
      />
    </div>
  );
}