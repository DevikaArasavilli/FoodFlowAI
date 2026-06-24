import { useEffect, useState } from "react";
import API from "../../services/api";

export default function FavoritesManagement() {

  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");

  const fetchRestaurants = async () => {
    try {

      const response =
        await API.get("/restaurants");

      const data =
        response.data.restaurants.map(
          (restaurant) => ({
            ...restaurant,
            favorites:
              Math.floor(
                Math.random() * 500
              ) + 50,
          })
        );

      setRestaurants(data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Favorites Management
        </h1>

        <button
          onClick={fetchRestaurants}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Refresh
        </button>

      </div>

      <input
        type="text"
        placeholder="Search Restaurant..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full border rounded-lg px-4 py-2 mb-5"
      />

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-3 text-left">
                Restaurant
              </th>

              <th className="p-3 text-left">
                Cuisine
              </th>

              <th className="p-3 text-left">
                Rating
              </th>

              <th className="p-3 text-left">
                Favorites
              </th>

            </tr>

          </thead>

          <tbody>

            {restaurants
              .filter((restaurant) =>
                restaurant.name
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  )
              )
              .sort(
                (a, b) =>
                  b.favorites -
                  a.favorites
              )
              .map((restaurant) => (

                <tr
                  key={restaurant._id}
                  className="border-t hover:bg-gray-50"
                >

                  <td className="p-3 font-semibold">
                    {restaurant.name}
                  </td>

                  <td className="p-3">
                    {restaurant.cuisine}
                  </td>

                  <td className="p-3">
                    ⭐ {restaurant.rating}
                  </td>

                  <td className="p-3 font-bold text-red-500">
                    ❤️ {restaurant.favorites}
                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}