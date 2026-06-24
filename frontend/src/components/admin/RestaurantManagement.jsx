import { useEffect, useState } from "react";
import API from "../../services/api";

export default function RestaurantManagement() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
   const [deliveryFee, setDeliveryFee] = useState("");
const [rating, setRating] = useState("");
const [showAdd, setShowAdd] = useState(false);

const [newName, setNewName] = useState("");
const [newCuisine, setNewCuisine] = useState("");
const [newTime, setNewTime] = useState("");
const [newFee, setNewFee] = useState("");
const [newRating, setNewRating] = useState(4.5);

  const fetchRestaurants = async () => {
    try {
      const response = await API.get("/restaurants");

      setRestaurants(response.data.restaurants);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this restaurant?"
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`/restaurants/${id}`);

    await fetchRestaurants();

    alert("Restaurant deleted successfully!");
  } catch (error) {
    console.error(error);

    alert("Failed to delete restaurant.");
  }
};
const handleEdit = (restaurant) => {
  setEditingRestaurant(restaurant);

  setName(restaurant.name);
  setCuisine(restaurant.cuisine);
  setDeliveryTime(restaurant.deliveryTime);
  setDeliveryFee(restaurant.deliveryFee);
  setRating(restaurant.rating);
};
const handleUpdate = async () => {
  try {
    await API.put(
      `/restaurants/${editingRestaurant._id}`,
      {
        name,
        cuisine,
        deliveryTime,
        deliveryFee: Number(deliveryFee),
        rating: Number(rating),
      }
    );

    setEditingRestaurant(null);

    fetchRestaurants();

    alert("Restaurant updated successfully!");

  } catch (error) {
    console.error(error);

    alert("Update failed.");
  }
};
const handleAddRestaurant = async () => {
  try {
    await API.post("/restaurants", {
      name: newName,
      cuisine: newCuisine,
      description: "",
      deliveryTime: newTime,
      deliveryFee: Number(newFee),
      banner: "",
      rating: Number(newRating),
    });

    setShowAdd(false);

    fetchRestaurants();

    setNewName("");
    setNewCuisine("");
    setNewTime("");
    setNewFee("");
    setNewRating(4.5);

    alert("Restaurant Added!");

  } catch (error) {
    console.error(error);
  }
};

  useEffect(() => {
    fetchRestaurants();
  }, []);

  if (loading) {
    return (
      <h2 className="text-2xl font-bold">
        Loading Restaurants...
      </h2>
    );
  }

  return (
    <div className="p-6">
<div className="flex justify-between items-center mb-6 gap-4">
  <h1 className="text-3xl font-bold">
    Restaurant Management
  </h1>

  <div className="flex gap-3">
    <input
      type="text"
      placeholder="Search Restaurant..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border rounded-lg px-4 py-2"
    />

    <button
      onClick={() => setShowAdd(true)}
      className="bg-green-600 text-white px-4 py-2 rounded-lg"
    >
      + Add
    </button>

    <button
      onClick={fetchRestaurants}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
    >
      Refresh
    </button>
  </div>

</div>
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Cuisine</th>
              <th className="p-3 text-left">Delivery</th>
              <th className="p-3 text-left">Fee</th>
              <th className="p-3 text-left">Rating</th>
              <th className="p-3 text-center">
                Actions
              </th>
            </tr>

          </thead>

          <tbody>

            {restaurants
  .filter((restaurant) =>
    restaurant.name
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .map((restaurant) => (

              <tr
                key={restaurant._id}
                className="border-t"
              >
                <td className="p-3">
                  {restaurant.name}
                </td>

                <td className="p-3">
                  {restaurant.cuisine}
                </td>

                <td className="p-3">
                  {restaurant.deliveryTime}
                </td>
<td className="p-3 font-semibold text-green-700">
  ₹{Number(restaurant.deliveryFee).toFixed(2)}
</td>

                <td className="p-3">
                  ⭐ {restaurant.rating}
                </td>

                <td className="p-3 text-center">

                  <button
  onClick={() => handleEdit(restaurant)}
  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
>
  Edit
</button>
<button
  onClick={() => handleDelete(restaurant._id)}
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

      {/* Edit Restaurant Modal */}
      {editingRestaurant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

          <div className="bg-white rounded-xl shadow-lg p-6 w-[400px]">

            <h2 className="text-2xl font-bold mb-5">
              Edit Restaurant
            </h2>

            <input
              className="w-full border rounded p-2 mb-3"
              placeholder="Restaurant Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="w-full border rounded p-2 mb-3"
              placeholder="Cuisine"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
            />

            <input
              className="w-full border rounded p-2 mb-3"
              placeholder="Delivery Time"
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value)}
            />

            <input
              className="w-full border rounded p-2 mb-3"
              placeholder="Delivery Fee"
              value={deliveryFee}
              onChange={(e) => setDeliveryFee(e.target.value)}
            />

            <input
              className="w-full border rounded p-2 mb-5"
              placeholder="Rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setEditingRestaurant(null)}
                className="px-4 py-2 bg-gray-500 text-white rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save
              </button>

            </div>

          </div>

        </div>
      )}
  {/* Add Restaurant Modal */}
{showAdd && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

    <div className="bg-white rounded-xl shadow-xl p-6 w-[420px]">

      <h2 className="text-2xl font-bold mb-5">
        Add Restaurant
      </h2>

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Restaurant Name"
        value={newName}
        onChange={(e)=>setNewName(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Cuisine"
        value={newCuisine}
        onChange={(e)=>setNewCuisine(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Delivery Time"
        value={newTime}
        onChange={(e)=>setNewTime(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Delivery Fee"
        value={newFee}
        onChange={(e)=>setNewFee(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-5"
        placeholder="Rating"
        value={newRating}
        onChange={(e)=>setNewRating(e.target.value)}
      />

      <div className="flex justify-end gap-3">

        <button
          onClick={()=>setShowAdd(false)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

        <button
          onClick={handleAddRestaurant}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

      </div>

    </div>

  </div>
)}
    </div>
  );
}