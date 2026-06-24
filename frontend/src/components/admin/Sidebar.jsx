import {
  LayoutDashboard,
  Store,
  UtensilsCrossed,
  ShoppingBag,
  CreditCard,
  Heart,
  Settings,
  Users,
  BarChart3,
} from "lucide-react";

export default function Sidebar({
  activeTab,
  setActiveTab,
}) {
  const menus = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      id: "restaurants",
      label: "Restaurants",
      icon: <Store size={20} />,
    },
    {
      id: "foods",
      label: "Foods",
      icon: <UtensilsCrossed size={20} />,
    },
    {
      id: "orders",
      label: "Orders",
      icon: <ShoppingBag size={20} />,
    },
    {
      id: "payments",
      label: "Payments",
      icon: <CreditCard size={20} />,
    },
    {
      id: "favorites",
      label: "Favorites",
      icon: <Heart size={20} />,
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings size={20} />,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 size={20} />,
    },
      {
  id: "users",
  label: "Users",
  icon: <Users size={20} />,
},
  ];

  return (
    <div className="w-64 bg-white shadow-lg">

      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-orange-600">
          FoodFlowAI
        </h1>
      </div>

      <div className="p-4 space-y-2">

        {menus.map((menu) => (
          <button
            key={menu.id}
            onClick={() =>
              setActiveTab(menu.id)
            }
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${
              activeTab === menu.id
                ? "bg-orange-600 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {menu.icon}

            {menu.label}
          </button>
        ))}

      </div>
    </div>
  );
}