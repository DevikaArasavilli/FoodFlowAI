import API from "../../services/api";
import { useState } from "react";

export default function SettingsManagement() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [fullName, setFullName] = useState(
    user?.fullName || ""
  );

  const [email, setEmail] = useState(
    user?.email || ""
  );

  const [password, setPassword] = useState("");

  const saveProfile = () => {

    alert(
      "Profile Updated Successfully"
    );

  };

 const changePassword = async () => {

  if (!password) {
    alert("Enter new password");
    return;
  }

  try {

    const response = await API.put(
      "/auth/change-password",
      {
        password,
      }
    );

    alert(response.data.message);

    setPassword("");

  } catch (error) {

    alert(
      error.response?.data?.message ||
      "Failed to update password"
    );

  }

};
  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-8">

        Settings

      </h1>

      {/* Profile */}

      <div className="bg-white rounded-xl shadow p-6 mb-8">

        <h2 className="text-xl font-bold mb-5">

          Admin Profile

        </h2>

        <div className="space-y-4">

          <input
            type="text"
            value={fullName}
            onChange={(e)=>
              setFullName(
                e.target.value
              )
            }
            className="w-full border rounded-lg p-3"
            placeholder="Full Name"
          />

          <input
            type="email"
            value={email}
            onChange={(e)=>
              setEmail(
                e.target.value
              )
            }
            className="w-full border rounded-lg p-3"
            placeholder="Email"
          />

          <button
            onClick={saveProfile}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Save Profile
          </button>

        </div>

      </div>

      {/* Password */}

      <div className="bg-white rounded-xl shadow p-6 mb-8">

        <h2 className="text-xl font-bold mb-5">

          Change Password

        </h2>

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e)=>
            setPassword(
              e.target.value
            )
          }
          className="w-full border rounded-lg p-3 mb-4"
        />

        <button
          onClick={changePassword}
          className="bg-green-600 text-white px-5 py-2 rounded-lg"
        >
          Update Password
        </button>

      </div>

      {/* System */}

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-xl font-bold mb-5">

          System Information

        </h2>

        <div className="space-y-3">

          <p>

            <strong>Application:</strong>

            {" "}FoodFlowAI

          </p>

          <p>

            <strong>Version:</strong>

            {" "}1.0.0

          </p>

          <p>

            <strong>Environment:</strong>

            {" "}Production

          </p>

          <p>

            <strong>Role:</strong>

            {" "}

            <span className="text-green-600 font-bold">

              {user?.role}

            </span>

          </p>

        </div>

      </div>

    </div>

  );

}