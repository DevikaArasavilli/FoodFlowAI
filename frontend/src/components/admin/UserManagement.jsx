import { useEffect, useState } from "react";
import API from "../../services/api";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await API.get("/auth/users");

      setUsers(response.data.users);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <h2 className="text-2xl font-bold">
        Loading Users...
      </h2>
    );
  }

  const filteredUsers = users.filter(
    (user) =>
      user.fullName
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      user.email
        .toLowerCase()
        .includes(search.toLowerCase())
  );
  const handleDelete = async (id) => {

  if (
    !window.confirm(
      "Delete this user?"
    )
  ) {
    return;
  }

  try {

    await API.delete(
      `/auth/users/${id}`
    );

    fetchUsers();

    alert("User deleted successfully");

  } catch (error) {

    console.error(error);

    alert("Delete failed");

  }

};

  const handleChangeRole = async (
  id,
  currentRole
) => {

  const newRole =
    currentRole === "admin"
      ? "user"
      : "admin";

  try {

    await API.put(
      `/auth/users/${id}/role`,
      {
        role: newRole,
      }
    );

    fetchUsers();

    alert("Role updated successfully");

  } catch (error) {

    console.error(error);

    alert("Failed to update role");

  }

};

  return (
  <div className="p-6">

    <div className="flex justify-between items-center mb-6">

      <h1 className="text-3xl font-bold">
        User Management
      </h1>

      <button
        onClick={fetchUsers}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        Refresh
      </button>

    </div>

    <input
      type="text"
      placeholder="Search by name or email..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full mb-6 border rounded-lg px-4 py-2"
    />

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-3 text-left">
              Name
            </th>

            <th className="p-3 text-left">
              Email
            </th>

            <th className="p-3 text-left">
              Phone
            </th>

            <th className="p-3 text-left">
              Role
            </th>

            <th className="p-3 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {filteredUsers.map((user) => (

            <tr
              key={user._id}
              className="border-t"
            >

              <td className="p-3">
                {user.fullName}
              </td>

              <td className="p-3">
                {user.email}
              </td>

              <td className="p-3">
                {user.phone}
              </td>

              <td className="p-3">

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    user.role === "admin"
                      ? "bg-green-600"
                      : "bg-gray-500"
                  }`}
                >
                  {user.role}
                </span>

              </td>

              <td className="p-3 text-center">

              <button
  onClick={() =>
    handleChangeRole(
      user._id,
      user.role
    )
  }
  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
>
  {user.role === "admin"
    ? "Make User"
    : "Make Admin"}
</button>

                <button
  onClick={() =>
    handleDelete(user._id)
  }
  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
>
  Delete
</button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
);
}