import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AddressManagement() {

  const [addresses, setAddresses] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchAddresses = async () => {

    try {

      const response =
        await API.get("/address");

      setAddresses(
        response.data.addresses
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchAddresses();

  }, []);

  if (loading) {

    return (
      <h2 className="text-2xl font-bold">
        Loading Addresses...
      </h2>
    );

  }
  const handleDelete = async (id) => {

  if (!window.confirm("Delete this address?")) {
    return;
  }

  try {

    await API.delete(`/address/${id}`);

    fetchAddresses();

    alert("Address deleted successfully");

  } catch (error) {

    console.error(error);

    alert("Delete failed");

  }

};
const handleDefault = async (id) => {

  try {

    await API.put(`/address/default/${id}`);

    fetchAddresses();

    alert("Default address updated");

  } catch (error) {

    console.error(error);

    alert("Failed");

  }

};
  return (

  <div className="p-6">

    <div className="flex justify-between items-center mb-8">

      <h1 className="text-3xl font-bold">

        My Addresses

      </h1>

      <button
  onClick={() => alert("Add Address Form - Coming Next")}
  className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg"
>
  + Add Address
</button>

    </div>

    {addresses.length === 0 ? (

      <div className="bg-white rounded-xl shadow p-8 text-center">

        <h2 className="text-xl font-semibold">

          No Address Found

        </h2>

        <p className="text-gray-500 mt-2">

          Add your first delivery address.

        </p>

      </div>

    ) : (

      <div className="grid md:grid-cols-2 gap-6">

        {addresses.map((address) => (

          <div
            key={address._id}
            className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition"
          >

            <div className="flex justify-between items-center mb-4">

              <h2 className="text-xl font-bold">

                {address.fullName}

              </h2>

              {address.isDefault && (

                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">

                  Default

                </span>

              )}

            </div>

            <p>

              📞 {address.phone}

            </p>

            <p className="mt-2">

              {address.house}

            </p>

            <p>

              {address.area}

            </p>

            <p>

              {address.city}, {address.state}

            </p>

            <p>

              {address.pincode}

            </p>

            <p className="mt-2 text-gray-600">

              {address.landmark}

            </p>

            <div className="flex gap-3 mt-6">

              <button
  onClick={() => alert("Edit Address - Coming Next")}
  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
>
  Edit
</button>
<button
  onClick={() => handleDelete(address._id)}
  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
>
  Delete
</button>
              {!address.isDefault && (

               <button
  onClick={() => handleDefault(address._id)}
  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
>
  Set Default
</button>

              )}

            </div>

          </div>

        ))}

      </div>

    )}

  </div>

);

}