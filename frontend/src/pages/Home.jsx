import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { 
  Search, 
  MapPin, 
  ShoppingCart, 
  Heart, 
  Star, 
  Clock, 
  CircleDollarSign, 
  ArrowRight 
} from 'lucide-react';

export default function Home() {
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = [
  {
    id: "burger",
    name: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "pizza",
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "biryani",
    name: "Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "dessert",
    name: "Dessert",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "coffee",
    name: "Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "healthy",
    name: "Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
  }
];
const [favorites, setFavorites] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('burger'); // default category pre-selected
  const [toast, setToast] = useState(null);
  const [showAllRestaurants, setShowAllRestaurants] = useState(false);
const [selectedRestaurant, setSelectedRestaurant] = useState(null);

 useEffect(() => {
  const fetchFoodsByCategory = async () => {
    try {
      const res = await API.get(
        `/foods/category/${selectedCategory}`
      );

      setFoods(res.data.foods);
    } catch (error) {
      console.error(error);
    }
  };

  if (selectedCategory) {
    fetchFoodsByCategory();
  } else {
    setFoods([]);
  }
}, [selectedCategory]);
   const [restaurants, setRestaurants] = useState([]);
const [foods, setFoods] = useState([]);
const [restaurantFoods, setRestaurantFoods] = useState([]);
const [allFoods, setAllFoods] = useState([]);

// Search all foods from database
const filteredFoods = allFoods.filter((food) =>
  food.name.toLowerCase().includes(
    searchQuery.toLowerCase()
  ) ||
  food.restaurant.toLowerCase().includes(
    searchQuery.toLowerCase()
  )
);

// Search restaurants
const filteredRestaurants = restaurants.filter(
  (restaurant) =>
    restaurant.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
);

// Load restaurants
useEffect(() => {
  fetchRestaurants();
  fetchFavorites();
}, []);

const fetchRestaurants = async () => {
  try {
    const res = await API.get("/restaurants");
    setRestaurants(res.data.restaurants);
  } catch (error) {
    console.error(error);
  }
};
const fetchFavorites = async () => {
  try {
    const res = await API.get("/favorites");

    console.log("Favorites:", res.data.favorites);

    setFavorites(res.data.favorites);
  } catch (error) {
    console.error(error);
  }
};
const fetchRestaurantFoods = async (restaurantName) => {
  try {
    const res = await API.get(
      `/foods/restaurant/${encodeURIComponent(restaurantName)}`
    );

    setRestaurantFoods(res.data.foods);
  } catch (error) {
    console.error(error);
  }
};
// Load all foods for search
useEffect(() => {
  fetchAllFoods();
}, []);

const fetchAllFoods = async () => {
  try {
    const res = await API.get("/foods");
    setAllFoods(res.data.foods);
  } catch (error) {
    console.error(error);
  }
};
useEffect(() => {
  const savedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

  setCart(savedCart);
  setCartCount(savedCart.length);
}, []);
useEffect(() => {
  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );
}, [cart]);
// What should be displayed
const displayFoods =
  searchQuery.trim() !== ""
    ? filteredFoods
    : foods;

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

const toggleFavorite = async (restaurantId) => {
  try {
    const favorite = favorites.find(
      (fav) =>
        fav.restaurant &&
        fav.restaurant._id === restaurantId
    );

    if (favorite) {
      await API.delete(`/favorites/${favorite._id}`);

      setFavorites(prev =>
        prev.filter(
          fav => fav._id !== favorite._id
        )
      );
    } else {
      const res = await API.post(
        "/favorites",
        { restaurantId }
      );

      setFavorites(prev => [
        ...prev,
        res.data.favorite
      ]);
    }
  } catch (error) {
    console.error(error);
  }
};
  const addToCart = (food) => {
  const existing = cart.find(
    (item) => item._id === food._id
  );

  if (existing) {
    triggerToast(`${food.name} already in cart`);
    return;
  }

  setCart((prev) => [...prev, food]);
  setCartCount((prev) => prev + 1);

  triggerToast(`${food.name} added to cart`);
};
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col relative" id="culinaswift-home-root-canvas">
      
      {/* Dynamic Floating Toast alert */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#a83300] text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 transition-all duration-300 transform scale-100 ring-4 ring-[#a83300]/20 animate-fade-in">
          <ShoppingCart className="w-5 h-5 animate-bounce" />
          <p className="text-xs font-bold leading-none">{toast}</p>
        </div>
      )}

      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-12 h-20 bg-surface/85 dark:bg-surface-container/85 border-b border-outline-variant/30 shadow-sm backdrop-blur-xl">
        {/* Brand / Left Side */}
        <div className="flex items-center gap-6">
         <span className="text-2xl md:text-[32px] font-extrabold text-red-600">
  FoodFlowAI
</span>
          {/* Search Bar on Left (Desktop) */}
          <div className="hidden md:flex items-center bg-surface-container-low rounded-full px-4 py-2 border border-outline-variant focus-within:border-primary transition-colors">
            <Search className="w-5 h-5 text-on-surface-variant mr-2" />
            <input 
              type="text"
              placeholder="Find food or restaurants"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none focus:ring-0 text-sm font-medium w-64 text-on-surface placeholder:text-on-surface-variant/70"
            />
          </div>
        </div>

        {/* Navigation Links (Center/Desktop) */}
<div className="hidden md:flex items-center gap-8">
  <Link
    to="/admin"
    className="font-bold text-gray-700 hover:text-red-600 transition-colors"
  >
    Admin
  </Link>

  <Link
    to="/dashboard"
    className="font-bold text-gray-700 hover:text-red-600 transition-colors"
  >
    User
  </Link>

  <Link
    to="/cart"
    className="font-bold text-gray-700 hover:text-red-600 transition-colors"
  >
    Cart
  </Link>
</div>

{/* Actions / Right Side */}
{/* Actions / Right Side */}
<div className="flex items-center gap-4">

  <button className="md:hidden">
    <Search className="w-5 h-5" />
  </button>

  <Link
    to="/cart"
    className="text-gray-700 hover:text-red-600 transition-colors duration-200 relative flex items-center justify-center p-2 rounded-full hover:bg-gray-100"
  >
    <ShoppingCart className="w-6 h-6" />

    {cartCount > 0 && (
      <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black min-w-[18px] px-1 rounded-full flex items-center justify-center">
        {cartCount}
      </span>
    )}
  </Link>

  <Link
    to="/login"
    className="bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-red-700"
  >
    Sign In
  </Link>

</div>
      </nav>

      {/* Main Content Canvas */}
      <main className="flex-grow pt-20">
        
        {/* Hero Section */}
        <section className="relative w-full h-[614px] min-h-[400px] flex items-center justify-center overflow-hidden">
          {/* Hero Image Background with high-res crisp Pizza */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCbrjTJbuOI7284e2Vm1YfUcqBZ7NnCphT5tkBNNxYQT6asSNpgfwx6M0jHY8QjL4xaXPrX9yvHLF_tHn_X9-DC6xInMa5yZrJKU7YsuRQztX0Gj4YKfo9X23G8qkIuuWZehFTaN6Hi6Wb1iHeQtL3yoqdIayNlr9EXkyWNR68nMyfY4py7JG4RikmhD_qLfJrwQgFi02lh_1EEjjfDTJiRN4DL-0vqgGv8CjNYWOJy5jGzRISDDxGwt7ZLLgptmKzi-5_ke_3n0ZHE')` 
            }}
          />
          {/* Overlay for contrast */}
          <div className="absolute inset-0 z-0 bg-black/40" />

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 flex flex-col items-center">
            <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white mb-6 drop-shadow-md leading-tight">
              Craving something extraordinary?
            </h1>
            
            {/* Glassmorphic Search Bar */}
            <div className="bg-white/80 backdrop-blur-md p-2 rounded-full flex items-center w-full max-w-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-white/25">
              <MapPin className="text-primary ml-4 w-5 h-5" />
              <input 
                type="text"
                placeholder="Enter delivery address"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="flex-grow bg-transparent border-none outline-none focus:ring-0 text-base font-medium px-4 text-on-surface placeholder:text-on-surface-variant/80"
              />
              <button className="bg-primary text-on-primary px-8 py-3.5 rounded-full text-sm font-bold hover:bg-primary-container transition-colors ml-2 shadow-md hover:shadow-lg">
                Find Food
              </button>
            </div>
          </div>
        </section>

        {/* Category Horizontal Scroll */}
        <section className="py-12 max-w-7xl mx-auto px-4 md:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-extrabold text-on-surface">
                Explore Categories
              </h2>
              <p className="text-xs text-on-surface-variant font-medium mt-1">
                Click any category below to immediately view and order relevant artisanal dishes
              </p>
            </div>
            {selectedCategory && (
              <button 
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-bold text-[#a83300] hover:underline self-start md:self-auto bg-orange-50 px-3 py-1 rounded-full cursor-pointer"
              >
                Clear Selection
              </button>
            )}
          </div>

          <div className="flex overflow-x-auto gap-4 scrollbar-hide pb-4 snap-x snap-mandatory">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button 
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(curr => curr === cat.id ? null : cat.id);
                  }}
                  className={`flex-shrink-0 flex items-center gap-3 border px-6 py-3 rounded-full hover:border-[#a83300] hover:shadow-md transition-all duration-200 snap-start cursor-pointer group ${
                    isActive 
                      ? 'border-[#a83300] bg-orange-50/70 ring-2 ring-[#a83300]/20 shadow-xs' 
                      : 'bg-white border-outline-variant text-on-surface'
                  }`}
                >
                  <img 
                    alt={cat.name} 
                    src={cat.image} 
                    referrerPolicy="no-referrer"
                    className={`w-8 h-8 object-cover rounded-md group-hover:scale-105 transition-transform ${isActive ? 'scale-105 ring-1 ring-[#a83300]' : ''}`}
                  />
                  <span className={`text-sm font-black ${isActive ? 'text-[#a83300]' : 'text-on-surface'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Dynamic Category Dishes Section */}
        {selectedCategory && (
          <section className="py-8 max-w-7xl mx-auto px-4 md:px-12 bg-gradient-to-br from-orange-50/40 via-white to-orange-50/10 rounded-2xl border border-outline-variant/60 shadow-xs mb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-[#a83300] bg-orange-100/60 px-3 py-1 rounded-full border border-orange-250/20">
                  Instant Specialty Finder
                </span>
                <h3 className="text-xl md:text-2xl font-black text-on-surface tracking-tight mt-2 capitalize flex items-center gap-2">
                  <span>Fresh Hot {selectedCategory} Dishes for You</span>
                </h3>
                <p className="text-xs text-on-surface-variant font-semibold mt-1">
                  Enjoy instantaneous dispatch from premium kitchen hubs near you!
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant font-bold bg-white border border-outline-variant px-3.5 py-2 rounded-full shadow-xs">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
<span>
  {foods.length}
  Specialties Delivered Instantaneously
</span>              </div>
            </div>

            {/* Dishes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {displayFoods.map((dish) => (              
                   <div 
                  key={dish._id}
                  className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-44 bg-neutral-100 overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 duration-500 transition-transform" 
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-black text-[#a83300] shadow-xs tracking-wider">
                      {dish.category}
                    </div>
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-base font-extrabold text-on-surface tracking-tight line-clamp-1">
                          {dish.name}
                        </h4>
                        <div className="flex items-center gap-0.5 text-xs text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded font-black shrink-0">
                          <span>{dish.rating}</span>
                          <Star className="w-3 h-3 fill-emerald-800 text-emerald-800 inline-block align-middle ml-0.5" />
                        </div>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-2 font-medium line-clamp-3">
                        {dish.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-outline-variant/45 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] text-secondary font-bold block uppercase tracking-wider">Price</span>
                        <span className="text-lg font-black text-on-surface">₹{dish.price}</span>
                      </div>
                      
                      <button 
                       onClick={() => addToCart(dish)}
                        className="bg-[#a83300] hover:bg-[#8e2b00] active:scale-95 duration-150 text-white px-4 py-2.5 rounded-xl text-xs font-black shadow-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingCart className="w-4 h-4" /> Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Featured Restaurants Section */}
        <section className="py-12 bg-surface-container-lowest border-t border-outline-variant/30">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl md:text-[28px] font-extrabold text-on-surface tracking-tight">
                  Featured Restaurants
                </h2>
                <p className="text-sm text-on-surface-variant mt-2 font-medium">
                  Curated selections just for you
                </p>
              </div>
              <button 
                onClick={() => setShowAllRestaurants(prev => !prev)}
                className="hidden md:flex items-center text-[#a83300] font-extrabold text-sm hover:underline cursor-pointer"
              >
                {showAllRestaurants ? 'Show less' : 'See all'} <ArrowRight className={`w-4 h-4 ml-1 transition-transform ${showAllRestaurants ? 'rotate-90' : ''}`} />
              </button>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(showAllRestaurants
  ? (searchQuery ? filteredRestaurants : restaurants)
  : (searchQuery
      ? filteredRestaurants.slice(0, 3)
      : restaurants.slice(0, 3))).map((res) => {
const isFav = favorites.some(
  (fav) =>
    fav.restaurant &&
    fav.restaurant._id === res._id
);
const isSelected = selectedRestaurant?._id === res._id;
                return (
                  <div 
                    key={res._id}
                    onClick={() => {
  setSelectedRestaurant(res);
  fetchRestaurantFoods(res.name);
}}
                    className={`group bg-white rounded-xl overflow-hidden border shadow-sm hover:shadow-[0_10px_30px_rgba(40,44,63,0.08)] transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
                      isSelected ? 'border-[#a83300] ring-2 ring-[#a83300]/20' : 'border-outline-variant'
                    }`}
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-neutral-100">
                      <img 
                        alt={res.name} 
                        src={res.image}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      />
                      
                      {/* Status Chip */}
                      {res.isPromoted && (
                        <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-extrabold px-3 py-1 rounded-md shadow-sm">
                          PROMOTED
                        </div>
                      )}

                      {res.isFastest && (
                        <div className="absolute top-4 left-4 bg-[#1e293b]/90 text-white text-[10px] font-extrabold px-3 py-1 rounded-md shadow-sm">
                          FASTEST
                        </div>
                      )}

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(res._id);
                        }}
                        className="absolute top-4 right-4 bg-white/95 backdrop-blur-md p-2 rounded-full text-on-surface-variant hover:text-primary transition-colors shadow-sm cursor-pointer"
                      >
<Heart
  className={`w-5 h-5 transition-all duration-200 ${
    isFav
      ? "fill-red-500 text-red-500"
      : "text-gray-500 hover:text-red-500"
  }`}
/>
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-extrabold text-on-surface truncate pr-2 group-hover:text-primary transition-colors duration-150">
                          {res.name}
                        </h3>
                        <div className="flex items-center bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded text-emerald-800 shrink-0">
                          <span className="text-xs font-bold">{res.rating}</span>
                          <Star className="w-3 h-3 ml-1 fill-emerald-800 text-emerald-800" />
                        </div>
                      </div>

                      <p className="text-xs text-on-surface-variant font-medium mb-4 truncate">
                        {res.cuisine}
                      </p>
                      <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
  <MapPin className="w-3 h-3" />
  {res.location}
</p>
                      
                      <hr className="border-t border-outline-variant/50 mb-4" />

                      <div className="flex justify-between items-center text-xs text-on-surface-variant font-bold">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4 text-on-surface-variant/80" />
                              <span>{res.deliveryTime}</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-outline-variant" />
                        <div className="flex items-center gap-1">
                          <CircleDollarSign className="w-4 h-4 text-on-surface-variant/80" />
                          <span>{res.priceForTwo}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={() => setShowAllRestaurants(prev => !prev)}
              className="md:hidden w-full mt-6 py-3 border border-outline-variant text-primary font-bold text-sm rounded-lg text-center hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              {showAllRestaurants ? 'Show Less Restaurants' : 'View All Restaurants'}
            </button>
          </div>
        </section>
        {selectedRestaurant && (
  <section className="py-10 max-w-7xl mx-auto px-4 md:px-12">
    <h2 className="text-3xl font-bold mb-6">
      {selectedRestaurant.name} Menu
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {restaurantFoods.map((food) => (
        <div
          key={food._id}
          className="bg-white rounded-xl shadow p-4"
        >
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-48 object-cover rounded-lg"
          />

          <h3 className="font-bold text-lg mt-3">
            {food.name}
          </h3>

          <p className="text-sm text-gray-500">
            {food.description}
          </p>

          <div className="flex justify-between mt-3">
<span className="font-bold text-red-600">
  ₹{food.price}
</span>            <span>⭐ {food.rating}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
)}
      </main>

      {/* Footer */}
     {/* Footer */}
<footer className="w-full py-12 px-4 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto bg-gray-900 mt-16 text-xs text-gray-300 rounded-t-xl">

  {/* Brand Column */}
  <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
    <span className="text-2xl font-black text-red-500">
      FoodFlowAI
    </span>

    <p className="text-gray-400 mt-2 max-w-xs">
      Order delicious food from your favorite restaurants and get it delivered fast to your doorstep.
    </p>

    <p className="text-gray-500 mt-4 font-medium">
      © {new Date().getFullYear()} FoodFlowAI. All rights reserved.
    </p>
  </div>

  {/* Quick Links */}
  <div className="flex flex-col gap-3">
    <h5 className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-1">
      Quick Links
    </h5>

    <a href="/" className="hover:text-red-500 transition-colors">
      Home
    </a>

    <a href="/dashboard" className="hover:text-red-500 transition-colors">
      User Dashboard
    </a>

    <a href="/admin" className="hover:text-red-500 transition-colors">
      Admin Dashboard
    </a>
  </div>

  {/* Support */}
  <div className="flex flex-col gap-3">
    <h5 className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-1">
      Support
    </h5>

    <a href="/cart" className="hover:text-red-500 transition-colors">
      Cart
    </a>

    <a href="/login" className="hover:text-red-500 transition-colors">
      Sign In
    </a>

    <a href="/register" className="hover:text-red-500 transition-colors">
      Register
    </a>
  </div>

</footer>

    </div>
  );
}
