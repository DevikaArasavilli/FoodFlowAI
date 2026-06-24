import { useEffect, useState } from "react";
import API from "../../services/api";

export default function PaymentsManagement() {

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const fetchPayments = async () => {
    try {

      const response =
        await API.get("/orders");

      setOrders(response.data.orders);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const revenue = orders.reduce(
    (sum, order) => sum + (order.total || 0),
    0
  );

  const completed =
    orders.filter(
      o => o.status === "Completed"
    ).length;

  const pending =
    orders.filter(
      o => o.status === "Pending"
    ).length;
  const exportCSV = () => {

  const rows = [
    [
      "Customer",
      "Amount",
      "Payment",
      "Status",
      "Date",
    ],
  ];

  orders.forEach((o) => {

    rows.push([
      o.user?.fullName || "Guest",
      o.total,
      o.paymentMethod,
      o.status,
      new Date(
        o.createdAt
      ).toLocaleDateString(),
    ]);

  });

  const csvContent =
    rows
      .map((e) => e.join(","))
      .join("\n");

  const blob = new Blob(
    [csvContent],
    {
      type: "text/csv",
    }
  );

  const url =
    URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;

  a.download = "payments.csv";

  a.click();

};
  return (
  <div className="p-6">

    <div className="flex justify-between items-center mb-6">

      <h1 className="text-3xl font-bold">
        Payments Management
      </h1>
<div className="flex gap-3">

<button
  onClick={fetchPayments}
  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
>
  Refresh
</button>

<button
  onClick={exportCSV}
  className="bg-green-600 text-white px-4 py-2 rounded-lg"
>
  Export CSV
</button>

</div>
    </div>

    {/* Summary Cards */}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

      <div className="bg-green-100 p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold">
          Total Revenue
        </h2>
        <p className="text-3xl font-bold mt-2">
          ₹{revenue}
        </p>
      </div>

      <div className="bg-blue-100 p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold">
          Completed Payments
        </h2>
        <p className="text-3xl font-bold mt-2">
          {completed}
        </p>
      </div>

      <div className="bg-yellow-100 p-5 rounded-xl shadow">
        <h2 className="text-lg font-semibold">
          Pending Payments
        </h2>
        <p className="text-3xl font-bold mt-2">
          {pending}
        </p>
      </div>

    </div>
    <div className="mb-5">

  <input
    type="text"
    placeholder="Search Payments..."
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
    className="w-full border rounded-lg px-4 py-2"
  />

</div>

    {/* Payments Table */}

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-3 text-left">
              Order ID
            </th>

            <th className="p-3 text-left">
              Customer
            </th>

            <th className="p-3 text-left">
              Amount
            </th>

            <th className="p-3 text-left">
              Payment
            </th>

            <th className="p-3 text-left">
              Status
            </th>

            <th className="p-3 text-left">
              Date
            </th>

          </tr>

        </thead>

        <tbody>

          {orders
  .filter((order) => {

    const keyword =
      search.toLowerCase();

    return (

      order.user?.fullName
        ?.toLowerCase()
        .includes(keyword) ||

      order.paymentMethod
        ?.toLowerCase()
        .includes(keyword) ||

      order.status
        ?.toLowerCase()
        .includes(keyword) ||

      order._id
        .toLowerCase()
        .includes(keyword)

    );

  })
  .map((order) => (
            <tr
              key={order._id}
              className="border-t hover:bg-gray-50"
            >

              <td className="p-3">
                {order._id.slice(-6)}
              </td>

              <td className="p-3">
                {order.user?.fullName || "Guest"}
              </td>

              <td className="p-3 font-semibold">
                ₹{order.total}
              </td>

              <td className="p-3">
                {order.paymentMethod}
              </td>

              <td className="p-3">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    order.status === "Completed"
                      ? "bg-green-500"
                      : order.status === "Pending"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  }`}
                >
                  {order.status}
                </span>

              </td>

              <td className="p-3">

                {new Date(
                  order.createdAt
                ).toLocaleDateString()}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
);
}