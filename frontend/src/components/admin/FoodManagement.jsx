import { useEffect, useState } from "react";
import API from "../../services/api";

export default function FoodManagement() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingFood, setEditingFood] = useState(null);
 const [restaurants, setRestaurants] = useState([]);
const [foodName, setFoodName] = useState("");
const [restaurant, setRestaurant] = useState("");
const [category, setCategory] = useState("");
const [price, setPrice] = useState("");
const [rating, setRating] = useState("");

const [showAdd, setShowAdd] = useState(false);

const [newFoodName, setNewFoodName] = useState("");
const [newRestaurant, setNewRestaurant] = useState("");
const [newCategory, setNewCategory] = useState("");
const [newPrice, setNewPrice] = useState("");
const [newRating, setNewRating] = useState(4.5);
const [newDescription, setNewDescription] = useState("");
const [newImage, setNewImage] = useState("");
  const fetchFoods = async () => {
    try {
      const response = await API.get("/foods");

      setFoods(response.data.foods);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const fetchRestaurants = async () => {
  try {
    const response = await API.get("/restaurants");

    setRestaurants(response.data.restaurants);

  } catch (error) {
    console.error(error);
  }
};
const handleDelete = async (id) => {

  const confirmDelete = window.confirm(
    "Delete this food?"
  );

  if (!confirmDelete) return;

  try {

    await API.delete(`/foods/${id}`);

    fetchFoods();

    alert("Food deleted successfully!");

  } catch (error) {

    console.error(error);

    alert("Delete failed.");

  }
};
const handleEdit = (food) => {
  setEditingFood(food);

  setFoodName(food.name);
  setRestaurant(food.restaurant);
  setCategory(food.category);
  setPrice(food.price);
  setRating(food.rating);
};
const handleUpdate = async () => {
  try {

    await API.put(
      `/foods/${editingFood._id}`,
      {
        name: foodName,
        restaurant,
        category,
        price: Number(price),
        rating: Number(rating),
      }
    );

    setEditingFood(null);

    fetchFoods();

    alert("Food updated successfully!");

  } catch (error) {
    console.error(error);

    alert("Update failed.");
  }
};
const handleAddFood = async () => {
  try {

   await API.post("/foods", {
  name: newFoodName,
  description: newDescription,
  restaurant: newRestaurant,
  category: newCategory,
  price: Number(newPrice),
  rating: Number(newRating),
  image: newImage,
});
    setShowAdd(false);

    fetchFoods();

    setNewFoodName("");
    setNewRestaurant("");
    setNewCategory("");
    setNewPrice("");
    setNewRating(4.5);
    setNewDescription("");
    setNewImage("");
    alert("Food Added Successfully!");

  } catch (error) {
    console.error(error);

    alert("Failed to add food.");
  }
};
  useEffect(() => {
    fetchFoods();
    fetchRestaurants(); 
  }, []);

  if (loading) {
    return (
      <h2 className="text-2xl font-bold">
        Loading Foods...
      </h2>
    );
  }

  return (
    <div className="p-6">

<div className="flex justify-between items-center mb-6 gap-4">
<h1 className="text-3xl font-bold">
  Food Management
</h1>

<div className="flex gap-3">

  <input
    type="text"
    placeholder="Search Food..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="border rounded-lg px-4 py-2"
  />

  <button
    onClick={fetchFoods}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
  >
    Refresh
  </button>
<button
  onClick={() => setShowAdd(true)}
  className="bg-green-600 text-white px-4 py-2 rounded-lg"
>
  + Add Food
</button>
</div>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Restaurant
              </th>

              <th className="p-3 text-left">
                Category
              </th>

              <th className="p-3 text-left">
                Price
              </th>

              <th className="p-3 text-left">
                Rating
              </th>

              <th className="p-3 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {foods
  .filter((food) =>
    food.name
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .map((food) => (

              <tr
                key={food._id}
                className="border-t"
              >

                <td className="p-3">
                  {food.name}
                </td>

                <td className="p-3">
                  {food.restaurant}
                </td>

                <td className="p-3">
                  {food.category}
                </td>

                <td className="p-3">
                  ₹{food.price}
                </td>

                <td className="p-3">
                  ⭐ {food.rating}
                </td>

                <td className="p-3 text-center">
<button
  onClick={() => handleEdit(food)}
  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
>
  Edit
</button>
<button
  onClick={() => handleDelete(food._id)}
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
   {editingFood && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white rounded-xl p-6 w-[420px] shadow-lg">

      <h2 className="text-2xl font-bold mb-5">
        Edit Food
      </h2>

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Food Name"
        value={foodName}
        onChange={(e)=>setFoodName(e.target.value)}
      />
      <input
  className="w-full border rounded p-2 mb-3"
  placeholder="Description"
  value={newDescription}
  onChange={(e) => setNewDescription(e.target.value)}
/>

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Restaurant"
        value={restaurant}
        onChange={(e)=>setRestaurant(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Category"
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Price"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
      />
      <input
  className="w-full border rounded p-2 mb-3"
  placeholder="Image URL"
  value={newImage}
  onChange={(e) => setNewImage(e.target.value)}
/>

      <input
        className="w-full border rounded p-2 mb-5"
        placeholder="Rating"
        value={rating}
        onChange={(e)=>setRating(e.target.value)}
      />

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setEditingFood(null)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

        <button
          onClick={handleUpdate}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

      </div>

    </div>

  </div>
)}
{showAdd && (
  <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

    <div className="bg-white rounded-xl shadow-lg p-6 w-[420px]">

      <h2 className="text-2xl font-bold mb-5">
        Add Food
      </h2>

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Food Name"
        value={newFoodName}
        onChange={(e) => setNewFoodName(e.target.value)}
      />
          <input
  className="w-full border rounded p-2 mb-3"
  placeholder="Description"
  value={newDescription}
  onChange={(e) => setNewDescription(e.target.value)}
/>

      <select
        className="w-full border rounded p-2 mb-3"
        value={newRestaurant}
        onChange={(e) => setNewRestaurant(e.target.value)}
      >
        <option value="">Select Restaurant</option>

        {restaurants.map((restaurant) => (
          <option
            key={restaurant._id}
            value={restaurant.name}
          >
            {restaurant.name}
          </option>
        ))}
      </select>

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Category"
        value={newCategory}
        onChange={(e) => setNewCategory(e.target.value)}
      />

      <input
        className="w-full border rounded p-2 mb-3"
        placeholder="Price"
        value={newPrice}
        onChange={(e) => setNewPrice(e.target.value)}
      />
       <input
  className="w-full border rounded p-2 mb-3"
  placeholder="Image URL"
  value={newImage}
  onChange={(e) => setNewImage(e.target.value)}
/>

      <input
        className="w-full border rounded p-2 mb-5"
        placeholder="Rating"
        value={newRating}
        onChange={(e) => setNewRating(e.target.value)}
      />

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setShowAdd(false)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

        <button
          onClick={handleAddFood}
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