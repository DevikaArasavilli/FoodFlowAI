import API from "../services/api";
import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Receipt,
  Heart,
  CreditCard,
  Settings,
  LogOut,
  Home,
  Briefcase,
  Plus,
  Edit2,
  Bell,
  Shield,
  ChevronRight,
  Menu,
  Utensils,
  Flame,
  Trash2,
  Check,
  User,
  Phone,
  MapPin,
  Mail,
  ChevronLeft,
  X,
  Sparkles,
  Search,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';

export default function UserDashboard({

  onBack,
  currentUserEmail,
  profile,
  onLogout,
  onUpdateProfile
}) {
  const navigate = useNavigate();
  const defaultEmail = currentUserEmail || "alex.morgan@example.com";

  // Tab/Section navigation state (settings is selected by default in your HTML)
  const [activeSection, setActiveSection] = useState('settings');

  // Personal Information States

  const [firstName, setFirstName] = useState("Alex");
  const [lastName, setLastName] = useState("Morgan");
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [savingState, setSavingState] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
 const [selectedImage, setSelectedImage] = useState(null);
const fileInputRef = React.useRef(null);
  // Address states
  const [addresses, setAddresses] = useState([]);
  const defaultAddress =
    addresses.find((a) => a.isDefault) || null;
  // Modals for editing/adding
  const [showAddressModal, setShowAddressModal] =
    useState(false);
  const [editingAddress, setEditingAddress] =
    useState(null);
  const [fullNameInput, setFullNameInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [houseInput, setHouseInput] = useState("");
  const [areaInput, setAreaInput] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [stateInput, setStateInput] = useState("");
  const [pincodeInput, setPincodeInput] = useState("");
  const [landmarkInput, setLandmarkInput] = useState("");
  const [savingAddress, setSavingAddress] = useState(false);
  // Preferences Toggles
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSms, setNotifSms] = useState(false);
  const [notifPromos, setNotifPromos] = useState(true);
  const [notifMeals, setNotifMeals] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  // Payment Cards States
  const [paymentCards, setPaymentCards] = useState([
    { id: 1, brand: 'Visa', last4: '4242', exp: '12/26', isDefault: true },
    { id: 2, brand: 'Mastercard', last4: '8812', exp: '09/27', isDefault: false }
  ]);
  const [showCardModal, setShowCardModal] = useState(false);
  const [cardNo, setCardNo] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Pro features modal
  const [showProModal, setShowProModal] = useState(false);
  const [isPro, setIsPro] = useState(false);

  // Security popup states
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  // Side nav mobile display toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loadingOrders, setLoadingOrders] =
    useState(true);
    const fetchProfile = async () => {
  try {
    const response = await API.get("/users/profile");

    const user = response.data.user;

    const names = user.fullName.split(" ");

    setFirstName(names[0] || "");

    setLastName(names.slice(1).join(" ") || "");

    setEmail(user.email || "");

    setPhone(user.phone || "");

    if (user.profileImage) {
  setSelectedImage(
    `http://localhost:5000${user.profileImage}`
  );
}  

    if (user.notifications) {
      setNotifEmail(user.notifications.email);
      setNotifSms(user.notifications.sms);
      setNotifPromos(user.notifications.promotions);
      setNotifMeals(user.notifications.meals);
    }

  } catch (error) {

    console.error(error);

  }
};
const fetchFavorites = async () => {
  try {

    const response = await API.get("/favorites");

    console.log("Dashboard Favorites:", response.data);

    setFavorites(response.data.favorites);

  } catch (error) {

    console.error(error);

  }
};
  // Load custom diet profile defaults if available
useEffect(() => {
  fetchProfile();
  fetchFavorites();
}, []);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get(
          "/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrders(response.data.orders);

      } catch (error) {
        console.error(error);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();

  }, []);
  useEffect(() => {

    const fetchAddresses = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await API.get(
          "/address",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setAddresses(response.data.addresses);

      } catch (error) {

        console.error(error);

      }

    };

    fetchAddresses();

  }, []);
const handleProfileImageChange = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const formData = new FormData();
  formData.append("profileImage", file);

  try {
    const response = await API.put(
      "/users/profile-image",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setSelectedImage(
      `http://localhost:5000${response.data.profileImage}?t=${Date.now()}`
    );

    // Reload latest profile from database
    await fetchProfile();

    setSuccessMessage("✅ Profile image updated successfully!");

    setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

  } catch (error) {
    console.error(error);
    setSuccessMessage("❌ Failed to upload image.");
  }
};

 const handleSaveChanges = async (e) => {
  if (e) e.preventDefault();

  try {

    setSavingState(true);

    // Update Profile
    await API.put("/users/profile", {
      fullName: `${firstName} ${lastName}`.trim(),
      email,
      phone,
    });

    // Update Notification Preferences
    await API.put("/users/preferences", {
      email: notifEmail,
      sms: notifSms,
      promotions: notifPromos,
      meals: notifMeals,
    });

    setSaveSuccess(true);

    await fetchProfile();

    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);

  } catch (error) {

    console.error(error);

    alert(
      error.response?.data?.message ||
      "Failed to update profile"
    );

  } finally {

    setSavingState(false);

  }
};
 const handleOpenEditAddress = (addr) => {

    setEditingAddress(addr);

    setFullNameInput(addr.fullName || "");
    setPhoneInput(addr.phone || "");
    setHouseInput(addr.house || "");
    setAreaInput(addr.area || "");
    setCityInput(addr.city || "");
    setStateInput(addr.state || "");
    setPincodeInput(addr.pincode || "");
    setLandmarkInput(addr.landmark || "");

    setShowAddressModal(true);

  };
  const handleOpenAddAddress = () => {

    setEditingAddress(null);

    setFullNameInput("");
    setPhoneInput("");
    setHouseInput("");
    setAreaInput("");
    setCityInput("");
    setStateInput("");
    setPincodeInput("");
    setLandmarkInput("");

    setShowAddressModal(true);

  };
  const handleSaveAddress = async () => {

    try {

      const token = localStorage.getItem("token");

      const addressData = {
        fullName: fullNameInput,
        phone: phoneInput,
        house: houseInput,
        area: areaInput,
        city: cityInput,
        state: stateInput,
        pincode: pincodeInput,
        landmark: landmarkInput,
      };

      if (editingAddress) {

        await API.put(
          `/address/${editingAddress._id}`,
          addressData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      } else {

        await API.post(
          "/address",
          addressData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      }

      const response = await API.get("/address", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAddresses(response.data.addresses);

      setShowAddressModal(false);
      setSuccessMessage(
        editingAddress
          ? "✅ Address updated successfully!"
          : "✅ Address added successfully!"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

    } catch (error) {

      console.error(error);

setSuccessMessage("❌ Failed to save address.");

setTimeout(() => {
  setSuccessMessage("");
}, 3000);
    }

  };
  const handleSetDefaultAddress = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await API.put(
        `/address/default/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const response = await API.get("/address", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAddresses(response.data.addresses);

setSuccessMessage("✅ Default address updated successfully!");

setTimeout(() => {
  setSuccessMessage("");
}, 3000);
    } catch (error) {

      console.error(error);

      setSuccessMessage("❌ Failed to update default address.");

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

    }

  };
  const handleDeleteAddress = async (id) => {

    if (!window.confirm("Delete this address?"))
      return;

    try {

      const token = localStorage.getItem("token");

      await API.delete(`/address/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAddresses((prev) =>
        prev.filter((a) => a._id !== id)
      );

      alert("Address deleted successfully");

    } catch (error) {

      console.error(error);

      alert("Failed to delete address");

    }

  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (!cardNo || !cardExp) return;
    const last4 = cardNo.replace(/\s/g, '').slice(-4) || '1111';
    const newId = paymentCards.length > 0 ? Math.max(...paymentCards.map(c => c.id)) + 1 : 1;
    setPaymentCards(prev => [
      ...prev,
      {
        id: newId,
        brand: cardNo.startsWith('5') ? 'Mastercard' : 'Visa',
        last4: last4,
        exp: cardExp,
        isDefault: prev.length === 0
      }
    ]);
    setCardNo('');
    setCardExp('');
    setCardCvv('');
    setShowCardModal(false);
  };

  const handleDeleteCard = (id) => {
    setPaymentCards(prev => prev.filter(c => c.id !== id));
  };

  const handleUpgradePro = () => {
    setIsPro(true);
    setShowProModal(false);
  };
const handlePasswordSubmit = async (e) => {
  e.preventDefault();

  // Check password length
  if (newPassword.length < 8) {
    alert("Password must contain at least 8 characters.");
    return;
  }

  // ✅ Issue 2: Add this here
  if (newPassword !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    await API.put(
  "/auth/change-password",
  {
    oldPassword,
    newPassword,
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

    setPasswordChangeSuccess(true);

    setTimeout(() => {
      setPasswordChangeSuccess(false);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword(""); // Clear confirm password
      setShowSecurityModal(false);
    }, 2000);

  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Failed to change password"
    );
  }
};
const userAvatarImage =
    profile?.profileImage ||
    "/default-avatar.png";

  // Navigation link helper
  const renderNavLink = (id, label, iconComponent) => {
    const isActive = activeSection === id;
    return (
      <button
        key={id}
        onClick={() => {
          setActiveSection(id);
          setMobileMenuOpen(false);
        }}
        className={`w-[94%] flex items-center gap-4 px-4 py-3 mx-2 my-1 rounded-xl transition-all font-semibold text-sm cursor-pointer ${isActive
            ? 'bg-[#ffdbd0] text-[#f97316] font-bold border-l-4 border-[#f97316]'
            : 'text-[#5a5d73] hover:bg-[#ecedfb] hover:text-[#191b25]'
          }`}
      >
        {iconComponent}
        <span>{label}</span>
      </button>
    );
  };

  return (
    <div className="font-sans text-sm text-[#191b25] antialiased bg-[#faf8ff] min-h-screen flex flex-col lg:flex-row w-full overflow-x-hidden" id="user-settings-lounge-root">

      {/* Mobile Sticky / Floating Header */}
      <nav className="lg:hidden fixed top-0 w-full bg-white/90 backdrop-blur-xl z-30 flex items-center justify-between px-4 h-16 border-b border-[#e1e2ef]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#f97316] hover:bg-neutral-100 p-2 rounded-full cursor-pointer"
            aria-label="Navigation drawer open"
          >
            <Menu className="w-5 h-5" />
          </button>

          <span className="text-lg font-black text-[#f97316] tracking-tight">
            FoodFlowAI Settings
          </span>
        </div>

        {onBack && (
          <button
            onClick={onBack}
            className="text-[11px] font-bold text-gray-500 hover:text-[#f97316] uppercase border border-gray-300 px-3 py-1.5 rounded-full"
          >
            Leave Panel
          </button>
        )}

       <img
  src={selectedImage || userAvatarImage}
          alt="Alex's Account profile mini avatar thumbnail"
          className="w-8 h-8 rounded-full object-cover border border-[#e5beb2] shadow-sm"
          referrerPolicy="no-referrer"
        />
      </nav>
      <div className="relative w-20 h-20">
  <img
    src={selectedImage || userAvatarImage}
    className="w-20 h-20 rounded-full object-cover border-2 border-[#f97316]"
    alt="Profile"
  />

  <button
    onClick={() => fileInputRef.current.click()}
    className="absolute bottom-0 right-0 bg-[#f97316] text-white rounded-full p-2 hover:bg-orange-600"
  >
    <Camera className="w-4 h-4" />
  </button>

  <input
    ref={fileInputRef}
    type="file"
    accept="image/*"
    hidden
    onChange={handleProfileImageChange}
  />
</div>

      {/* Sidenavbar (collapsible drawer on mobile modal/desktop solid) */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-[#f2f3ff] border-r border-[#e1e2ef] py-6 shadow-md flex-shrink-0 z-40 transform transition-transform duration-300 lg:sticky lg:translate-x-0 lg:h-screen lg:flex lg:flex-col
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `} id="dashboard-sidebar-rail">

        {/* Mobile menu close trigger */}
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-4 right-4 p-1.5 bg-neutral-200/60 text-gray-600 rounded-full lg:hidden"
        >
          <X className="w-4 h-4" />
        </button>

        {/* User Card Welcome details widget */}
        <div className="px-6 py-6 border-b border-[#e1e2ef]/75 flex flex-col items-center">
          <div className="relative group">
            <img
              alt="Alex Morgan Studio Corporate Styled Portrait Avatar"
              className="w-20 h-20 rounded-full object-cover border-2 border-[#f97316] shadow-md group-hover:brightness-95 duration-150"
              src={selectedImage || userAvatarImage}
              referrerPolicy="no-referrer"
            />
            {isPro && (
              <span className="absolute bottom-0 right-0 bg-[#f43f5e] text-white font-black text-[9px] px-2 py-0.5 rounded-full uppercase border border-white">
                PRO ★
              </span>
            )}
          </div>
          <h2 className="text-base font-black text-[#191b25] text-center mt-3 tracking-tight">
            {firstName} {lastName}
          </h2>
          <p className="text-secondary text-xs text-center font-bold">
            {profile?.dietType ? `${profile.dietType} Guidelines` : "Premium Gastronomer"}
          </p>
        </div>

        {/* Dynamic navigation menus */}
        <nav className="flex-1 mt-6 flex flex-col gap-1 overflow-y-auto">
          {renderNavLink('overview', 'Account Overview', <LayoutDashboard className="w-4 h-4" />)}
          {renderNavLink('orders', 'Receipt History', <Receipt className="w-4 h-4" />)}
          {renderNavLink('favorites', 'My Bookmarks', <Heart className="w-4 h-4" />)}
          {renderNavLink('payments', 'Financial Cards', <CreditCard className="w-4 h-4 text-emerald-600" />)}
          {renderNavLink('settings', 'System Settings', <Settings className="w-4 h-4 text-[#f97316]" />)}
        </nav>

        {/* Sidenav Footer Actions info */}
        <div className="px-4 py-6 mt-auto border-t border-[#e1e2ef]/75 space-y-2">
          {!isPro ? (
            <button
              onClick={() => setShowProModal(true)}
              className="w-full py-2.5 px-4 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-xl text-xs font-black shadow hover:shadow-md transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Award className="w-4 h-4 animate-bounce" />
              Upgrade to Premium
            </button>
          ) : (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs font-bold text-emerald-800 flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#f97316]" />
              Premium Account Active
            </div>
          )}

          <div className="flex gap-2">
            {onBack && (
              <button
                onClick={onBack}
                className="flex-1 py-2 text-center text-xs font-black border border-[#e1e2ef] bg-white rounded-lg text-neutral-600 hover:bg-gray-100 transition duration-150 cursor-pointer"
              >
                Exit
              </button>
            )}
            <button
              onClick={() => navigate("/login")}
              className="flex-1 py-2 text-center text-xs font-black bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 rounded-lg transition duration-150 cursor-pointer flex items-center justify-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 w-full flex flex-col pt-20 lg:pt-6 max-w-5xl mx-auto px-4 md:px-8 pb-32">
        <AnimatePresence >

          {/* TAB 1: SYSTEM SETTINGS (Active in HTML prompt by default) */}
          {activeSection === 'settings' && (
            <motion.div
              key="settings-section"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              {/* Header Title section */}
              <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-gray-200/70">
                <div>
                  <h1 className="text-xl md:text-3xl font-black text-[#191b25] tracking-tight">
                    Profile Settings
                  </h1>
                  <p className="text-[#5a5d73] mt-1 font-semibold text-xs">
                    Manage your biological account credentials, secure coordinates, and system instructions.
                  </p>
                </div>

                <div className="flex gap-3">
                  {onBack && (
                    <button
                      onClick={() => navigate("/")}
                      className="px-5 py-2 border border-[#e1e2ef] bg-white rounded-xl text-[#191b25] hover:bg-[#f2f3ff] duration-150 font-bold text-xs cursor-pointer"
                    >
                      Back To Kitchen Lounge
                    </button>
                  )}
                  <button
                    onClick={handleSaveChanges}
                    disabled={savingState}
                    className="px-5 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white rounded-xl shadow hover:shadow-md duration-150 font-bold text-xs cursor-pointer flex items-center gap-1.5"
                  >
                    {savingState ? "Saving Parameters..." : "Save Changes"}
                  </button>
                </div>
              </header>

              {/* Toast Success Alert */}
              {saveSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-400 p-4 rounded-xl text-emerald-800 font-bold flex items-center gap-2 text-xs"
                >
                  <Check className="w-4.5 h-4.5 text-emerald-600 stroke-[3]" />
                  <span>Success! Your culinary credentials have been updated and synchronized to our persistent data layers.</span>
                </motion.div>
              )}

              {/* Bento Box Double layout panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* 1. Personal Information Section */}
                <div className="lg:col-span-8 space-y-6">

                  <section className="bg-white rounded-2xl p-6 border border-[#e1e2ef]/85 shadow-sm space-y-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#f2f3ff]/40 pointer-events-none opacity-45" />

                    <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                      <User className="w-5 h-5 text-[#f97316]" />
                      <h3 className="text-sm font-black text-[#191b25] uppercase tracking-wide">
                        Personal Information Parameters
                      </h3>
                    </div>

                    <form onSubmit={handleSaveChanges} className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
                      <div>
                        <label className="block text-[11px] font-black uppercase text-[#5a5d73] mb-1.5">First Given Name</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] focus:bg-white rounded-xl pl-9 pr-4 py-2.5 font-bold text-xs text-[#191b25] outline-none transition-all duration-150"
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-black uppercase text-[#5a5d73] mb-1.5">Family Surname</label>
                        <div className="relative">
                          <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] focus:bg-white rounded-xl pl-9 pr-4 py-2.5 font-bold text-xs text-[#191b25] outline-none transition-all duration-150"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[11px] font-black uppercase text-[#5a5d73] mb-1.5">MESSAGING EMAIL ADDRESS</label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] focus:bg-white rounded-xl pl-9 pr-4 py-2.5 font-bold text-xs text-[#191b25] outline-none transition-all duration-150"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-black uppercase text-[#5a5d73] mb-1.5">Phone Contact Coordinates</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] focus:bg-white rounded-xl pl-9 pr-4 py-2.5 font-bold text-xs text-[#191b25] outline-none transition-all duration-150"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="md:col-span-1 flex items-end">
                        <button
                          type="button"
                          onClick={() => setShowSecurityModal(true)}
                          className="w-full py-2.5 border border-amber-300 text-amber-700 hover:bg-amber-50 duration-150 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Shield className="w-4 h-4" />
                          Change Account Password
                        </button>
                      </div>
                    </form>
                  </section>

                  {/* Appetite Score Rules profile breakdown integration */}
                  {profile && (
                    <section className="bg-white rounded-2xl p-6 border border-[#e1e2ef]/85 shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <div className="flex items-center gap-2">
                          <Utensils className="w-4.5 h-4.5 text-[#f97316]" />
                          <h3 className="text-xs font-black text-[#191b25] uppercase tracking-wide">Nutrition Filter Guidelines</h3>
                        </div>
                        <span className="text-[10px] bg-[#f97316]/10 text-[#f97316] border border-[#f97316]/20 px-2.5 py-0.5 rounded-md uppercase font-black">
                          ACTIVE APETITE STATE
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-[#f2f3ff] border border-[#e1e2ef]/70 p-3.5 rounded-xl">
                          <span className="text-[9px] text-[#5a5d73] uppercase font-bold block">Dietary Constraint Regime</span>
                          <p className="text-xs font-black capitalize mt-1 text-[#191b25]">{profile.dietType}</p>
                        </div>

                        <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl col-span-2">
                          <span className="text-[9px] text-red-700 uppercase font-bold block">Exclusion Allergen Parameters</span>
                          <p className="text-xs font-black text-red-600 capitalize mt-1">
                            {profile.allergies && profile.allergies.length > 0
                              ? profile.allergies.join(', ')
                              : 'None Declared'}
                          </p>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 2. Interactive Saved Addresses Module */}
                  <section className="bg-white rounded-2xl p-6 border border-[#e1e2ef]/85 shadow-sm space-y-6">

                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">

                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-[#f97316]" />
                        <h3 className="text-sm font-black text-[#191b25] uppercase tracking-wide">
                          Saved Delivery Coordinates
                        </h3>
                      </div>

                      <button
                        onClick={handleOpenAddAddress}
                        className="w-8 h-8 rounded-full bg-[#f2f3ff] hover:bg-[#ffdbd0] hover:text-[#f97316] duration-200 flex items-center justify-center text-[#191b25] cursor-pointer"
                        id="add-address-action-btn"
                        aria-label="Add a new shipping coordinate"
                      >
                        <Plus className="w-4.5 h-4.5 stroke-[2.5]" />
                      </button>

                    </div>

                    {successMessage && (
                      <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-700 font-semibold">
                        {successMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {addresses.map((addr) => (
                        <div
                          key={addr._id}
                          className={`p-4 rounded-xl border border-gray-200 relative group transition-all duration-200 ${addr.isDefault ? 'bg-[#ffdbd0]/20 border-[#f97316]/50' : 'hover:bg-[#f2f3ff]/40'
                            }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-white rounded-lg border border-gray-100 text-[#f97316]">
                              <Home className="w-4 h-4" />                            </div>

                            <div className="flex-grow pr-10">

                              <h4 className="font-bold text-xs text-[#191b25] flex items-center gap-2">

                                {addr.fullName}

                                {addr.isDefault && (
                                  <span className="px-2 py-0.5 rounded bg-[#f97316] text-white text-[9px] uppercase font-bold tracking-wider">
                                    Default Delivery
                                  </span>
                                )}

                              </h4>

                              <p className="text-xs text-[#5a5d73] font-medium mt-1.5 leading-relaxed">

                                {addr.house}, {addr.area}

                                <br />

                                {addr.city}, {addr.state} - {addr.pincode}

                              </p>

                              <p className="text-xs mt-2">

                                📞 {addr.phone}

                              </p>

                              <p className="text-xs">

                                📍 {addr.landmark}

                              </p>

                              {!addr.isDefault && (

                                <button
                                  onClick={() => handleSetDefaultAddress(addr._id)}
                                  className="text-[10px] text-[#f97316] hover:underline font-bold uppercase mt-2.5 block cursor-pointer"
                                >
                                  Make Default Shipping
                                </button>

                              )}

                            </div>
                            {/* Float editing and delete actions inside coordinate card hover block */}
                            <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => handleOpenEditAddress(addr)}
                                className="p-1.5 bg-[#f2f3ff] hover:bg-neutral-200 text-[#191b25] rounded-full cursor-pointer"
                                aria-label="Edit coordinate record"
                              >
                                <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                              </button>
                              {!addr.isDefault && (
                                <button
                                  onClick={() => handleDeleteAddress(addr._id)}
                                  className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-full" aria-label="Delete coordinate record"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                </div>

                {/* 2. Preferences Sidebar Widget */}
                <div className="lg:col-span-4 space-y-6">

                  <section className="bg-white rounded-2xl p-6 border border-[#e1e2ef]/85 shadow-sm space-y-4">
                    <div className="flex items-center gap-1.5 border-b border-gray-100 pb-3">
                      <Bell className="w-4.5 h-4.5 text-[#f97316]" />
                      <h3 className="font-bold text-xs text-[#191b25] uppercase tracking-wide">System Preferences</h3>
                    </div>

                    <div className="space-y-4 pt-1">
                      {/* Preference toggle 1 */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-[#191b25] block">Email Alerts</span>
                          <span className="text-[10px] text-gray-400 block font-semibold">Security order bill receipts</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={notifEmail}
                          onChange={() => setNotifEmail(!notifEmail)}
                          className="h-4 w-4 text-[#f97316] focus:ring-[#f97316] border-gray-300 rounded"
                        />
                      </div>

                      {/* Preference toggle 2 */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-[#191b25] block">SMS Dispatch Alerts</span>
                          <span className="text-[10px] text-gray-400 block font-semibold">Courier tracker update notes</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={notifSms}
                          onChange={() => setNotifSms(!notifSms)}
                          className="h-4 w-4 text-[#f97316] focus:ring-[#f97316] border-gray-300 rounded"
                        />
                      </div>

                      {/* Preference toggle 3 */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-[#191b25] block">Exclusive Vouchers</span>
                          <span className="text-[10px] text-gray-400 block font-semibold">Weekly fine-dining promo codes</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={notifPromos}
                          onChange={() => setNotifPromos(!notifPromos)}
                          className="h-4 w-4 text-[#f97316] focus:ring-[#f97316] border-gray-300 rounded"
                        />
                      </div>

                      {/* Preference toggle 4 */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-[#191b25] block">Dietary Analyzer</span>
                          <span className="text-[10px] text-gray-400 block font-semibold">Alert matches on food allergens</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={notifMeals}
                          onChange={() => setNotifMeals(!notifMeals)}
                          className="h-4 w-4 text-[#f97316] focus:ring-[#f97316] border-gray-300 rounded"
                        />
                      </div>
                    </div>
                  </section>

                  {/* Fast Secure Layers Badge */}
                  <div className="bg-[#f2f3ff]/60 border border-[#e1e2ef] p-5 rounded-2xl text-center space-y-2">
                    <span className="text-xl">🛡️</span>
                    <h4 className="text-xs font-black text-[#191b25] uppercase tracking-wide">FoodFlowAI Cloud Auth Channel</h4>
                    <p className="text-[10px] text-[#5a5d73]">
                      Your diagnostic telemetry, preferences, and credit cards are tokenized on highly compliant military-grade secured keys. No information leaks outside the local application framework.
                    </p>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: ACCOUNT OVERVIEW */}
          {activeSection === 'overview' && (
            <motion.div
              key="overview-section"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <header className="pb-4 border-b border-gray-200">
                <h1 className="text-xl md:text-3xl font-black text-[#191b25] tracking-tight">Account Overview</h1>
                <p className="text-[#5a5d73] text-xs font-semibold">A snapshot of your activity logs, appetite metrics, and premium tiers.</p>
              </header>

              {/* Stats boxes row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white border border-[#e1e2ef] p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-black block">Total Meals Tracked</span>
                  <p className="text-3xl font-black text-[#f97316] mt-1">42</p>
                  <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3.5 h-3.5" /> +12% this month
                  </span>
                </div>

                <div className="bg-white border border-[#e1e2ef] p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-black block">Dietary Preference Match</span>
                  <p className="text-3xl font-black text-[#f97316] mt-1 capitalize">{profile?.dietType || 'Vegan'}</p>
                  <span className="text-[10px] text-[#5a5d73] font-bold block mt-1">100% Chef Compliance</span>
                </div>

                <div className="bg-white border border-[#e1e2ef] p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-black block">Default Address</span>
                  <p className="text-sm font-black">
                    {addresses.find(a => a.isDefault)?.house || "No Address"}
                  </p>

                  <span className="text-[10px] text-gray-400 block mt-1">
                    {addresses.find(a => a.isDefault)?.city},{" "}
                    {addresses.find(a => a.isDefault)?.state}
                  </span>
                </div>

                <div className="bg-white border border-[#e1e2ef] p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-[10px] text-gray-400 uppercase font-black block">Diner Loyalty Score</span>
                  <p className="text-3xl font-black text-[#f43f5e] mt-1">1,940</p>
                  <span className="text-[10px] text-[#f43f5e] font-extrabold block mt-1">Gold tier member ★</span>
                </div>
              </div>

              {/* Aesthetic promotional banner */}
              <div className="bg-gradient-to-r from-orange-400 to-rose-500 rounded-2xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1 z-10 max-w-xl">
                  <span className="bg-white/20 text-white font-black text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider block w-max">
                    exclusive voucher pipeline
                  </span>
                  <h3 className="text-lg md:text-2xl font-black">Enjoy $20 off on your next fine-dining chef lounge feast!</h3>
                  <p className="text-white/80 text-xs font-semibold">
                    Because your appetite telemetry is 100% pristine. Check your gourmet inbox for matching organic kitchens.
                  </p>
                </div>
                <button
                  onClick={() => alert("Coupon claimed successfully!")} className="px-6 py-3 bg-white hover:bg-neutral-100 duration-150 text-[#f97316] text-xs font-black rounded-xl shadow-md cursor-pointer z-10 flex items-center justify-center gap-1.5"
                >
                  Claim Code
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* TAB 3: RECEIPT HISTORY */}
          {activeSection === 'orders' && (
            <motion.div
              key="orders-section"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <header className="pb-4 border-b border-gray-200">
                <h1 className="text-xl md:text-3xl font-black text-[#191b25] tracking-tight">Receipt History</h1>
                <p className="text-[#5a5d73] text-xs font-semibold">Receipt records, payment verification, and dispatch logs.</p>
              </header>

              <div className="space-y-4">

                {loadingOrders ? (

                  <p className="text-gray-500">
                    Loading orders...
                  </p>

                ) : orders.length === 0 ? (

                  <p className="text-gray-500">
                    No orders found.
                  </p>

                ) : (

                  orders.map((order) => (

                    <div
                      key={order._id}
                      className="bg-white flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl border border-[#e1e2ef] hover:border-orange-200 duration-150 gap-4"
                    >

                      <div>
                        <h4 className="font-black text-sm text-[#191b25]">
                          Order #{order._id.slice(-6)}
                        </h4>

                        <p className="text-xs text-[#5a5d73] font-bold mt-1">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>

                        <div className="mt-2 space-y-1">

                          {order.items.map((item) => (

                            <p
                              key={item._id}
                              className="text-sm"
                            >
                              {item.name} × {item.quantity}
                            </p>

                          ))}

                        </div>
                      </div>

                      <div className="text-right">

                        <span className="text-base font-black text-[#191b25] block">
                          ₹{order.total}
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 mt-1 rounded-full font-extrabold text-[9px] uppercase tracking-wider ${order.status === "Pending"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            }`}
                        >

                          {order.status}

                        </span>

                        <p className="text-xs mt-2">
                          Payment: {order.paymentMethod}
                        </p>

                      </div>

                    </div>

                  ))

                )}

              </div>
            </motion.div>
          )}

          {/* TAB 4: MY BOOKMARKS */}
          
          {activeSection === 'favorites' && (
            <motion.div
              key="favorites-section"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <header className="pb-4 border-b border-gray-200">
                <h1 className="text-xl md:text-3xl font-black text-[#191b25] tracking-tight">Your Saved Bookmarks</h1>
                <p className="text-[#5a5d73] text-xs font-semibold">Your favorite gourmet kitchens and premium wellness menus.</p>
              </header>

  
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{console.log(favorites)}
  {favorites.length === 0 ? (
    <div className="col-span-2 bg-white rounded-xl p-8 text-center border">
      <Heart className="mx-auto w-10 h-10 text-gray-400" />
      <h3 className="mt-4 font-bold text-lg">
        No Favorites Yet
      </h3>
      <p className="text-gray-500 text-sm mt-2">
        Start adding restaurants from the Home page.
      </p>
    </div>
  ) : (
    favorites.map((fav) => {
  console.log("ONE FAVORITE", fav);
  const removeFavorite = async (favoriteId) => {
  try {
    await API.delete(`/favorites/${favoriteId}`);

    setFavorites((prev) =>
      prev.filter((f) => f._id !== favoriteId)
    );
  } catch (err) {
    console.error(err);
  }
};
return (
  <div
    key={fav._id}
    className="bg-white border border-[#e1e2ef] rounded-2xl p-4 flex gap-4 overflow-hidden relative shadow-sm"
  >
    <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-red-500">
      <img
        src={fav.restaurant.image}
        alt={fav.restaurant.name}
        className="w-full h-full object-cover"
      />
    </div>

    <div className="flex-1">
      <h4 className="font-extrabold text-sm">
        {fav.restaurant.name}
      </h4>

      <p className="text-xs text-orange-600">
        ⭐ {fav.restaurant.rating}
      </p>

      <p className="text-xs text-gray-500">
        {fav.restaurant.cuisine}
      </p>
    </div>

    <button
      onClick={() => removeFavorite(fav._id)}
      className="absolute top-4 right-4"
    >
      <Heart className="w-5 h-5 fill-red-500 text-red-500" />
    </button>
  </div>
);
  })
  )}
</div>
</motion.div>
          )}

          {/* TAB 5: FINANCIAL PAYMENT CARDS */}
          {activeSection === 'payments' && (
            <motion.div
              key="payments-section"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <header className="pb-4 border-b border-gray-200 flex justify-between items-center">
                <div>
                  <h1 className="text-xl md:text-3xl font-black text-[#191b25] tracking-tight">Financial Cards</h1>
                  <p className="text-[#5a5d73] text-xs font-semibold">Manage secure funding methods, digital wallets, and coupon accounts.</p>
                </div>
                <button
                  onClick={() => setShowCardModal(true)}
                  className="px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-black rounded-xl duration-150 shadow flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Card
                </button>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentCards.map((card) => (
                  <div
                    key={card.id}
                    className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between h-40 group"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl" />

                    <div className="flex justify-between items-start z-10">
                      <div>
                        {card.isDefault && (
                          <span className="bg-emerald-55 bg-emerald-500/30 text-emerald-300 text-[9px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">
                            Default Payment
                          </span>
                        )}
                        <h4 className="text-sm font-black tracking-wide mt-2">{card.brand}</h4>
                      </div>

                      <button
                        onClick={() => handleDeleteCard(card.id)}
                        className="text-gray-400 hover:text-white duration-150 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="z-10 mt-4">
                      <p className="text-lg font-bold font-mono tracking-widest text-neutral-300">
                        •••• •••• •••• {card.last4}
                      </p>
                    </div>

                    <div className="flex justify-between items-end z-10 text-neutral-400 text-[10px]">
                      <div>
                        <span>CARDHOLDER NAME</span>
                        <p className="text-white font-bold text-xs mt-0.5 uppercase">Alex Morgan</p>
                      </div>
                      <div>
                        <span>EXPIRES</span>
                        <p className="text-white font-bold text-xs mt-0.5 font-mono">{card.exp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating Action control block on mobile dashboard */}
      {activeSection === 'settings' && (
        <div className="lg:hidden fixed bottom-16 left-0 w-full bg-white/95 border-t border-[#e1e2ef] p-4 flex gap-4 z-20 shadow-lg">
          {onBack && (
            <button
              onClick={onBack}
              className="flex-1 py-3.5 border border-outline rounded-xl text-neutral-500 font-bold bg-white text-xs cursor-pointer"
            >
              Exit Preferences
            </button>
          )}
          <button
            onClick={handleSaveChanges}
            disabled={savingState}
            className="flex-1 py-3.5 bg-[#f97316] text-white rounded-xl text-xs font-black shadow cursor-pointer text-center"
          >
            {savingState ? "Saving State..." : "Save Coordinates"}
          </button>
        </div>
      )}

      {/* 1. Address Modal popup overlay */}
      <AnimatePresence>
        {showAddressModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full bg-white border border-[#e1e2ef] rounded-2xl p-6 shadow-2xl space-y-6 text-left"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h4 className="text-sm font-black text-[#191b25] uppercase tracking-wide">
                  {editingAddress ? 'Update Coordinate' : 'Declare New Destination coordinate'}
                </h4>
                <button
                  onClick={() => setShowAddressModal(false)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveAddress();
                }}
                className="space-y-4 text-xs font-semibold"
              >

                <div>
                  <label className="block mb-1 font-bold">
                    Full Name
                  </label>

                  <input
                    type="text"
                    required
                    value={fullNameInput}
                    onChange={(e) =>
                      setFullNameInput(e.target.value)
                    }
                    className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-bold">
                    Phone Number
                  </label>

                  <input
                    type="text"
                    required
                    value={phoneInput}
                    onChange={(e) =>
                      setPhoneInput(e.target.value)
                    }
                    className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-bold">
                    House / Flat No.
                  </label>

                  <input
                    type="text"
                    required
                    value={houseInput}
                    onChange={(e) =>
                      setHouseInput(e.target.value)
                    }
                    className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-bold">
                    Area / Street
                  </label>

                  <input
                    type="text"
                    required
                    value={areaInput}
                    onChange={(e) =>
                      setAreaInput(e.target.value)
                    }
                    className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div>

                    <label className="block mb-1 font-bold">
                      City
                    </label>

                    <input
                      type="text"
                      required
                      value={cityInput}
                      onChange={(e) =>
                        setCityInput(e.target.value)
                      }
                      className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                    />

                  </div>

                  <div>

                    <label className="block mb-1 font-bold">
                      State
                    </label>

                    <input
                      type="text"
                      required
                      value={stateInput}
                      onChange={(e) =>
                        setStateInput(e.target.value)
                      }
                      className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                    />

                  </div>

                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div>

                    <label className="block mb-1 font-bold">
                      Pincode
                    </label>

                    <input
                      type="text"
                      required
                      value={pincodeInput}
                      onChange={(e) =>
                        setPincodeInput(e.target.value)
                      }
                      className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                    />

                  </div>

                  <div>

                    <label className="block mb-1 font-bold">
                      Landmark
                    </label>

                    <input
                      type="text"
                      value={landmarkInput}
                      onChange={(e) =>
                        setLandmarkInput(e.target.value)
                      }
                      className="w-full bg-[#f2f3ff] rounded-xl px-4 py-2.5"
                    />

                  </div>

                </div>

                <div className="pt-2 flex gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      setShowAddressModal(false)
                    }
                    className="flex-1 py-3 bg-gray-200 rounded-xl font-bold"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#f97316] text-white rounded-xl font-bold"
                  >
                    {editingAddress
                      ? "Update Address"
                      : "Add Address"}
                  </button>

                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. New Card Modal popup overlay */}
      <AnimatePresence>
        {showCardModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full bg-white border border-[#e1e2ef] rounded-2xl p-6 shadow-2xl space-y-6 text-left"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h4 className="text-sm font-black text-[#191b25] uppercase tracking-wide">
                  Securely Tokenize card
                </h4>
                <button
                  onClick={() => setShowCardModal(false)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddCard} className="space-y-4 text-xs font-semibold">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Gourmet Credit Card Number</label>
                  <input
                    type="text"
                    required
                    placeholder="4242 4242 4242 4242"
                    value={cardNo}
                    onChange={(e) => {
                      // auto space layout
                      const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                      const matches = v.match(/\d{4,16}/g);
                      const match = matches && matches[0] || '';
                      const parts = [];
                      for (let i = 0, len = match.length; i < len; i += 4) {
                        parts.push(match.substring(i, i + 4));
                      }
                      if (parts.length > 0) setCardNo(parts.join(' '));
                      else setCardNo(v);
                    }}
                    className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] rounded-xl px-4 py-2.5 font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Expiration MM/YY</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={cardExp}
                      onChange={(e) => setCardExp(e.target.value)}
                      className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] rounded-xl px-4 py-2.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">CVV Layer</label>
                    <input
                      type="password"
                      required
                      placeholder="•••"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] rounded-xl px-4 py-2.5 font-bold"
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCardModal(false)}
                    className="flex-1 py-3 bg-neutral-100 text-neutral-600 rounded-xl font-bold cursor-pointer hover:bg-neutral-200 text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#f97316] hover:bg-[#ea580c] text-white font-black rounded-xl cursor-pointer text-center shadow"
                  >
                    Bind Card securely
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Change password Modal popup overlay */}
      <AnimatePresence>
        {showSecurityModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full bg-white border border-[#e1e2ef] rounded-2xl p-6 shadow-2xl space-y-6 text-left"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h4 className="text-sm font-black text-[#191b25] uppercase tracking-wide">
                  Change Credentials Password
                </h4>
                <button
                  onClick={() => setShowSecurityModal(false)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {passwordChangeSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl text-center text-xs font-bold text-emerald-800 space-y-2">
                  <span className="text-xl">🔑</span>
                  <h4>Security Token Updated Successfully!</h4>
                  <p className="text-[10px] text-gray-400">Storing state into authentication system hashes.</p>
                </div>
              ) : (
                <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs font-semibold">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Old Account password</label>
                    <input
                      type="password"
                      required
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] rounded-xl px-4 py-2.5 font-bold text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-1">Desired New password</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] rounded-xl px-4 py-2.5 font-bold text-xs"
                    />
                  </div>
                  <div>
  <label className="block text-gray-700 font-bold mb-1">
    Confirm New Password
  </label>

  <input
    type="password"
    required
    value={confirmPassword}
    onChange={(e) => setConfirmPassword(e.target.value)}
    className="w-full bg-[#f2f3ff] border border-transparent focus:border-[#f97316] rounded-xl px-4 py-2.5 font-bold text-xs"
  />
</div>

                  <div className="pt-2 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setShowSecurityModal(false)}
                      className="flex-1 py-3 bg-neutral-100 text-neutral-600 rounded-xl font-bold cursor-pointer hover:bg-neutral-200 text-center"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-amber-600 hover:bg-amber-75 bg-[#f97316] text-white font-black rounded-xl cursor-pointer text-center shadow"
                    >
                      Verify and Change
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Upgrade Pro Modal popup overlay */}
      <AnimatePresence>
        {showProModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full bg-white border border-[#e1e2ef] rounded-2xl p-6 shadow-2xl space-y-6 text-left"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-sm font-black text-orange-600 uppercase flex items-center gap-1.5 font-sans">
                  <Award className="w-5 h-5 text-orange-500 animate-spin" /> FoodFlowAI Premium Lounge
                </span>
                <button
                  onClick={() => setShowProModal(false)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs font-semibold">
                <p className="text-gray-600 leading-relaxed font-semibold">
                  Gain automatic chef validation compliance, allergen tags, and zero shipping fee logistics inside the gastronomy network.
                </p>

                <div className="space-y-2 pt-1 bg-orange-50/50 p-4 border border-orange-100 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#f97316] stroke-[2.5]" />
                    <span>Free shipping on all fine-dining kitchens forever</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#f97316] stroke-[2.5]" />
                    <span>Premium high-priority courier matching</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#f97316] stroke-[2.5]" />
                    <span>Michelin-tier algorithmic matching triggers</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowProModal(false)}
                    className="flex-1 py-3 bg-neutral-100 text-neutral-600 rounded-xl font-bold cursor-pointer hover:bg-neutral-200 text-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleUpgradePro}
                    className="flex-1 py-3 bg-[#f97316] hover:bg-[#ea580c] text-white font-black rounded-xl cursor-pointer text-center shadow"
                  >
                    Activate Pro Plan ($9.99/mo)
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
