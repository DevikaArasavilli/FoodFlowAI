import { Link, useNavigate } from "react-router-dom";
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  ChevronDown, 
  Heart, 
  Star, 
  Clock, 
  Truck, 
  ChevronLeft, 
  ChevronRight, 
  ShoppingCart,
  ArrowRight
} from 'lucide-react';

export default function RestaurantDetails() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [sortBy, setSortBy] = useState('rating'); // 'rating' | 'time' | 'delivery'
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [favorites, setFavorites] = useState(['nonnas-pizzeria', 'taj-spice']);
  const [currentPage, setCurrentPage] = useState(1);
  const [cartCount, setCartCount] = useState(2);
const [restaurants, setRestaurants] = useState([]);
useEffect(() => {
  fetchRestaurants();
}, []);

const fetchRestaurants = async () => {
  try {
    const res = await API.get("/restaurants");

    setRestaurants(res.data.restaurants);
  } catch (error) {
    console.error(error);
  }
};
const navigate = useNavigate();
  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Cuisine filter types
  const cuisines = ['All', 'Italian', 'Chinese', 'Indian', 'Mexican', 'Japanese', 'American', 'Healthy', 'Desserts'];

  // Sorting & Filtering logic combined
  const filteredAndSortedRestaurants = useMemo(() => {
    return restaurants
      .filter((res) => {
        const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          res.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCuisine = selectedCuisine === 'All' || 
          res.tags.some(tag => tag.toLowerCase() === selectedCuisine.toLowerCase());
        return matchesSearch && matchesCuisine;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (sortBy === 'time') {
          return a.timeMinutes - b.timeMinutes;
        }
        if (sortBy === 'delivery') {
          return a.deliveryFee - b.deliveryFee;
        }
        return 0;
      });
  }, [searchQuery, selectedCuisine, sortBy]);

  // Simulated total items pagination
  const totalPages = 3;

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col font-sans" id="discover-restaurants-root">
      
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-12 h-20 bg-surface/85 dark:bg-surface-container/85 border-b border-outline-variant/30 shadow-sm backdrop-blur-xl">
        {/* Brand / Left Side */}
        <div className="flex items-center gap-6">
          <span className="text-2xl md:text-[32px] font-extrabold text-[#a83300] tracking-tight">
  FoodFlowAI
</span>
          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-6 ml-8">
            <a href="#offers" className="text-secondary dark:text-secondary-fixed-dim font-bold hover:text-primary transition-colors duration-200 text-sm">Offers</a>
            <a href="#support" className="text-secondary dark:text-secondary-fixed-dim font-bold hover:text-primary transition-colors duration-200 text-sm">Support</a>
            <a href="#help" className="text-secondary dark:text-secondary-fixed-dim font-bold hover:text-primary transition-colors duration-200 text-sm">Help</a>
          </div>
        </div>

        {/* Actions / Right Side */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-surface-container rounded-full px-4 py-2 border border-outline-variant focus-within:border-primary transition-colors">
            <Search className="w-5 h-5 text-on-surface-variant mr-2" />
            <input 
              type="text"
              placeholder="Search for restaurants, cuisine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none focus:ring-0 text-sm font-medium w-64 text-on-surface placeholder:text-on-surface-variant/70"
            />
          </div>

          <button className="md:hidden text-primary hover:bg-surface-container-highest p-2 rounded-full transition-colors">
            <Search className="w-5 h-5" />
          </button>
          
<Link
  to="/login"
  className="bg-[#a83300] text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-[#922c00] transition-all hidden sm:block"
>
  Sign In
</Link>

          <button className="relative p-2 text-on-surface hover:bg-surface-container rounded-full transition-colors">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black h-4.5 min-w-[18px] px-1 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* User profile avatar markup */}
          <img 
            alt="User Profile" 
            className="w-10 h-10 rounded-full object-cover border-2 border-surface-container" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbBnLCWcEmV_yvIbOaf9YDlCsAp9AbhZIGkwhufq05Rws67yc9sUe3jTATH4cZj3t49Ax3MiOl2eJ5ccj7uMRCpFJmVu_5XrnGGj28CPpP6XYOxIWfzyZ7OY_1xJPv47K8zgSrURGZoVbo5kb8Xo9m7UzQ345pvTBqMH3SIMMydusZFd9rYbUNU-nbLQl44G4KVM8yGstc_0tLP6SvvwWs19aVm2H7r7VJZ8gxNwZ-sQl7hr27hWFpFY1xftiI0cCvTHl5XpEU98Te"
          />
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-8 pt-28">
        
        {/* Page Header */}
        <div className="mb-8 text-left" id="discover-header-section">
          <h1 className="text-3xl md:text-[40px] font-extrabold text-on-surface mb-2 tracking-tight">
            Restaurants Near You
          </h1>
          <p className="text-base text-on-surface-variant font-medium">
            Explore top-rated spots and hidden gems in your neighborhood.
          </p>
        </div>

        {/* Filter Bar with Horizontal Scrolling */}
        <div className="sticky top-20 z-40 bg-background/95 backdrop-blur-md py-4 mb-8 border-b border-outline-variant/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-2 md:pb-0 w-full">
            
            <button className="flex items-center gap-2 bg-surface-container px-4 py-2 rounded-full text-sm font-bold text-on-surface hover:bg-surface-container-high transition-colors whitespace-nowrap cursor-pointer">
              <SlidersHorizontal className="w-4.5 h-4.5" />
              <span>Filters</span>
            </button>
            
            <div className="h-6 w-px bg-outline-variant mx-1 hidden sm:block"></div>

            {/* Sort Dropdown Selector */}
            <div className="relative shrink-0">
              <button 
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-2 bg-white border border-outline-variant px-4 py-2 rounded-full text-sm font-bold text-on-surface hover:border-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Sort: {sortBy === 'rating' ? 'Rating' : sortBy === 'time' ? 'Speed' : 'Delivery Cost'}</span>
                <ChevronDown className="w-4.5 h-4.5" />
              </button>

              {showSortDropdown && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-outline-variant rounded-xl shadow-lg py-2 z-50">
                  <button 
                    onClick={() => { setSortBy('rating'); setShowSortDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-[#faf9fc] ${sortBy === 'rating' ? 'text-primary' : 'text-on-surface'}`}
                  >
                    Highest Rating
                  </button>
                  <button 
                    onClick={() => { setSortBy('time'); setShowSortDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-[#faf9fc] ${sortBy === 'time' ? 'text-primary' : 'text-on-surface'}`}
                  >
                    Fastest Delivery
                  </button>
                  <button 
                    onClick={() => { setSortBy('delivery'); setShowSortDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-[#faf9fc] ${sortBy === 'delivery' ? 'text-primary' : 'text-on-surface'}`}
                  >
                    Lowest Delivery Cost
                  </button>
                </div>
              )}
            </div>

            {/* Dynamic Cuisine Pills */}
            <div className="flex items-center gap-2">
              {cuisines.map((cuisine) => (
                <button
                  key={cuisine}
                  onClick={() => setSelectedCuisine(cuisine)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors border cursor-pointer ${
                    (cuisine === 'All' && selectedCuisine === 'All') || (selectedCuisine === cuisine)
                      ? 'bg-primary/10 text-primary border-primary/25 hover:bg-primary/20'
                      : 'bg-white text-on-surface border-outline-variant hover:border-primary'
                  }`}
                >
                  {cuisine === 'All' ? 'All Cuisines' : cuisine}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12" id="restaurants-grid-container">
          {filteredAndSortedRestaurants.map((res) => {
            const isFav = favorites.includes(res.id);
            return (
            <div
  key={res._id}
  onClick={() =>
    navigate(`/restaurant/${res._id}`)
  }
  className="bg-white rounded-xl ..."
>
                <div className="relative h-48 w-full overflow-hidden bg-neutral-100">
                  <img 
                    alt={res.name} 
                    src={res.image}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      res.isClosed ? 'grayscale' : ''
                    }`} 
                  />
                  
                  {res.isPromo && (
                    <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-extrabold text-primary shadow-sm">
                      Promo
                    </div>
                  )}

                  {res.isClosed && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="bg-surface-container-highest/90 text-on-surface px-4 py-1.5 rounded-full text-sm font-extrabold shadow-sm backdrop-blur-md">
                        Closed
                      </span>
                    </div>
                  )}

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(res.id);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/60 backdrop-blur-md rounded-full text-on-surface hover:bg-white hover:text-primary transition-colors shadow-sm cursor-pointer"
                  >
                    <Heart className={`w-4.5 h-4.5 ${isFav ? 'fill-primary text-primary' : ''}`} />
                  </button>
                </div>

                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1.5">
                    <h3 className="text-base font-extrabold text-on-surface truncate pr-2 group-hover:text-primary transition-colors">
                      {res.name}
                    </h3>
                    <div className="flex items-center bg-green-50 border border-green-100 px-1.5 py-0.5 rounded text-green-700 shrink-0">
                      <span className="text-xs font-bold mr-1">{res.rating}</span>
                      <Star className="w-3.5 h-3.5 fill-green-700 text-green-700" />
                    </div>
                  </div>

                  <p className="text-xs font-medium text-on-surface-variant mb-4 truncate">
                    {res.cuisine}
                  </p>

                  <div className="mt-auto pt-3 border-t border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant font-bold">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-on-surface-variant/80" />
                      <span>{res.time}</span>
                    </div>
                    {!res.isClosed && (
                      <div className="flex items-center gap-1">
                        <Truck className="w-4 h-4 text-on-surface-variant/80" />
                        <span>{res.delivery}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {filteredAndSortedRestaurants.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white border border-outline-variant/40 rounded-2xl space-y-3">
              <p className="text-sm font-bold text-neutral-500">No restaurants found matching your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCuisine('All'); setSortBy('rating'); }}
                className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-xl shadow-sm"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {filteredAndSortedRestaurants.length > 0 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface hover:bg-surface-container transition-colors disabled:opacity-50 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <button 
              onClick={() => setCurrentPage(1)}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold shadow-sm cursor-pointer ${
                currentPage === 1 ? 'bg-primary text-on-primary' : 'border border-transparent text-on-surface hover:bg-surface-container'
              }`}
            >
              1
            </button>
            
            <button 
              onClick={() => setCurrentPage(2)}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold cursor-pointer ${
                currentPage === 2 ? 'bg-primary text-on-primary' : 'border border-transparent text-on-surface hover:bg-surface-container'
              }`}
            >
              2
            </button>
            
            <button 
              onClick={() => setCurrentPage(3)}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold cursor-pointer ${
                currentPage === 3 ? 'bg-primary text-on-primary' : 'border border-transparent text-on-surface hover:bg-surface-container'
              }`}
            >
              3
            </button>
            
            <span className="text-on-surface-variant px-2 select-none">...</span>
            
            <button 
              onClick={() => setCurrentPage(8)}
              className={`w-10 h-10 flex items-center justify-center rounded-full font-bold cursor-pointer ${
                currentPage === 8 ? 'bg-primary text-on-primary' : 'border border-transparent text-on-surface hover:bg-surface-container'
              }`}
            >
              8
            </button>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-outline-variant text-on-surface hover:bg-surface-container transition-colors disabled:opacity-50 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        <button className="md:hidden w-full mt-6 py-3.5 border border-outline-variant text-primary font-bold text-sm rounded-lg text-center hover:bg-surface-container-low transition-colors cursor-pointer">
          View All Restaurants
        </button>

      </main>

      {/* Footer */}
<footer
  className="w-full py-12 px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8 bg-[#222831] mt-16 text-xs rounded-t-2xl"
  id="discover-footer"
>        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2 flex flex-col gap-4 text-left">
          <span className="text-lg font-black text-white">FoodFlowAI</span>
          <p className="text-neutral-400 mt-2 max-w-xs leading-relaxed">
            Discover unparalleled dining compatibility, recipe match suggestions, and active appetite delivery options near you.
          </p>
          <p className="text-neutral-500 mt-4 font-medium">
            © {new Date().getFullYear()} FoodFlowAI Technologies. All rights reserved.
          </p>
        </div>

        {/* Company Column */}
        <div className="flex flex-col gap-3 text-left">
          <h5 className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-1">Company</h5>
          <a className="hover:text-white transition-colors font-medium text-neutral-400" href="#about">About Us</a>
          <a className="hover:text-white transition-colors font-medium text-neutral-400" href="#partner">Partner with us</a>
        </div>
        
        {/* Support Column */}
        <div className="flex flex-col gap-3 text-left">
          <h5 className="text-[11px] font-extrabold text-white uppercase tracking-wider mb-1">Legal & Support</h5>
          <a className="hover:text-white transition-colors font-medium text-neutral-400" href="#terms">Terms of Service</a>
          <a className="hover:text-white transition-colors font-medium text-neutral-400" href="#privacy">Privacy Policy</a>
          <a className="hover:text-white transition-colors font-medium text-neutral-400" href="#contact">Contact</a>
        </div>
      </footer>

    </div>
  );
}
