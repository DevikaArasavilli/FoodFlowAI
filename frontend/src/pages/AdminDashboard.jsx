import { useState } from "react";

import Sidebar from "../components/admin/Sidebar";
import DashboardOverview from "../components/admin/DashboardOverview";
import RestaurantManagement from "../components/admin/RestaurantManagement";
import FoodManagement from "../components/admin/FoodManagement";
import OrdersManagement from "../components/admin/OrdersManagement";
import PaymentsManagement from "../components/admin/PaymentsManagement";
import FavoritesManagement from "../components/admin/FavoritesManagement";
import SettingsManagement from "../components/admin/SettingsManagement";
import Analytics from "../components/admin/Analytics";
import UserManagement from "../components/admin/UserManagement";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] =
    useState("dashboard");

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 p-6">

        {activeTab === "dashboard" && (
          <DashboardOverview />
        )}

        {activeTab === "restaurants" && (
          <RestaurantManagement />
        )}

        {activeTab === "foods" && (
          <FoodManagement />
        )}

        {activeTab === "orders" && (
          <OrdersManagement />
        )}

        {activeTab === "payments" && (
          <PaymentsManagement />
        )}

        {activeTab === "favorites" && (
          <FavoritesManagement />
        )}

        {activeTab === "users" && (
          <UserManagement />
        )}

        {activeTab === "settings" && (
          <SettingsManagement />
        )}

        {activeTab === "analytics" && (
          <Analytics />
        )}

      </div>
    </div>
  );
}