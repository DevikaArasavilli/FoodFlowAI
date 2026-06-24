import { useEffect, useState } from "react";
import API from "../../services/api";

export default function OrdersManagement() {

  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // -----------------------------
  // Fetch Orders
  // -----------------------------
  const fetchOrders = async () => {
    try {
      const response = await API.get("/orders");

      setOrders(response.data.orders);
      setFilteredOrders(response.data.orders);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // -----------------------------
  // Search Orders
  // -----------------------------
  useEffect(() => {

    const keyword = search.toLowerCase();

    const results = orders.filter((order) => {

      const customer =
        order.user?.fullName?.toLowerCase() ||
        "";

      const payment =
        order.paymentMethod?.toLowerCase() ||
        "";

      const status =
        order.status?.toLowerCase() ||
        "";

      const id =
        order._id.toLowerCase();

      return (
        customer.includes(keyword) ||
        payment.includes(keyword) ||
        status.includes(keyword) ||
        id.includes(keyword)
      );

    });

    setFilteredOrders(results);

  }, [search, orders]);

  // -----------------------------
  // Update Status
  // -----------------------------
  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await API.put(`/orders/${id}`, {
        status,
      });

      fetchOrders();

      alert("Order updated");

    } catch (error) {

      console.error(error);

      alert("Update failed");

    }

  };

  // -----------------------------
  // Delete Order
  // -----------------------------
  const deleteOrder = async (
    id
  ) => {

    const confirmDelete =
      window.confirm(
        "Delete this order?"
      );

    if (!confirmDelete) return;

    try {

      await API.delete(
        `/orders/${id}`
      );

      fetchOrders();

      alert("Order deleted");

    } catch (error) {

      console.error(error);

      alert("Delete failed");

    }

  };

  if (loading) {
    return (
      <div className="text-2xl font-bold p-8">
        Loading Orders...
      </div>
    );
  }
    return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Orders Management
        </h1>

        <button
          onClick={fetchOrders}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Refresh
        </button>

      </div>

      {/* Search */}

      <div className="mb-5">

        <input
          type="text"
          placeholder="Search by Customer, Status, Payment..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border rounded-lg px-4 py-2"
        />

      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">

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
                Total
              </th>

              <th className="p-3 text-left">
                Payment
              </th>

              <th className="p-3 text-left">
                Address
              </th>

              <th className="p-3 text-left">
                Status
              </th>

              <th className="p-3 text-left">
                Date
              </th>

              <th className="p-3 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredOrders.length === 0 ? (

              <tr>

                <td
                  colSpan="8"
                  className="text-center py-8"
                >
                  No Orders Found
                </td>

              </tr>

            ) : (

              filteredOrders.map((order) => (

                <tr
                  key={order._id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-3">
                    {order._id.slice(-6)}
                  </td>

                  <td className="p-3">
                    {order.user?.fullName ||
                      "Guest"}
                  </td>

                  <td className="p-3">
                    ₹{order.total}
                  </td>

                  <td className="p-3">
                    {order.paymentMethod}
                  </td>

                  <td className="p-3">
                    {order.address}
                  </td>

                  <td className="p-3">

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order._id,
                          e.target.value
                        )
                      }
                      className="border rounded px-2 py-1"
                    >

                      <option>
                        Pending
                      </option>

                      <option>
                        Preparing
                      </option>

                      <option>
                        Delivering
                      </option>

                      <option>
                        Completed
                      </option>

                      <option>
                        Cancelled
                      </option>

                    </select>

                  </td>

                  <td className="p-3">

                    {new Date(
                      order.createdAt
                    ).toLocaleDateString()}

                  </td>

                  <td className="p-3 text-center">

                    <button
                      onClick={() =>
                        deleteOrder(order._id)
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}