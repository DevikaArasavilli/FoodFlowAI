import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  ShoppingCart, 
  X, 
  Minus, 
  Plus, 
  ArrowLeft, 
  ArrowRight,
  TrendingDown,
  Gift
} from 'lucide-react';

export default function Cart({ onContinueShopping, onProceedToCheckout }) {
  const navigate = useNavigate();
  // Pre-populate with the 3 items specified in the HTML template
 const [cartItems, setCartItems] = useState([]);

useEffect(() => {
  const savedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const cartWithQuantity = savedCart.map(item => ({
    ...item,
    quantity: item.quantity || 1
  }));

  setCartItems(cartWithQuantity);
}, []);

  const [promoInput, setPromoInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // active discount percentage e.g., 20 for 20%
  const [promoMessage, setPromoMessage] = useState('');
  const [promoError, setPromoError] = useState('');

  // Cart operations
 // Cart operations
const updateQuantity = (id, change) => {
  const updatedCart = cartItems.map((item) => {
    if (item._id === id) {
      const newQty = item.quantity + change;

      return {
        ...item,
        quantity: newQty > 0 ? newQty : 1,
      };
    }

    return item;
  });

  setCartItems(updatedCart);

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );
};

const removeItem = (id) => {
  const updatedCart =
    cartItems.filter((item) => item._id !== id);

  setCartItems(updatedCart);

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );
};

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleanPromo = promoInput.trim().toUpperCase();
    if (!cleanPromo) return;

    if (cleanPromo === 'WELCOME20') {
      setAppliedDiscount(20);
      setPromoMessage('Promo WELCOME20 applied! 20% off all main selections.');
      setPromoError('');
    } else if (cleanPromo === 'APPETITE10') {
      setAppliedDiscount(10);
      setPromoMessage('Promo APPETITE10 applied! 10% off your delicacies.');
      setPromoError('');
    } else {
      setPromoError('Oops! That coupon is either expired or invalid.');
      setPromoMessage('');
    }
  };

  // Calculations
  const totalItemCount = useMemo(() => cartItems.reduce((acc, item) => acc + item.quantity, 0), [cartItems]);
  
  const subtotal = useMemo(() => cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cartItems]);
  
  const deliveryFee = subtotal > 0 ? 4.99 : 0;
  
  const taxesAndFees = useMemo(() => Number((subtotal * 0.1).toFixed(2)), [subtotal]);
  
  const discountValue = useMemo(() => {
    if (appliedDiscount > 0) {
      return Number((subtotal * (appliedDiscount / 100)).toFixed(2));
    }
    return 0;
  }, [subtotal, appliedDiscount]);

  const finalTotal = useMemo(() => {
    const calculation = subtotal + deliveryFee + taxesAndFees - discountValue;
    return Math.max(0, Number(calculation.toFixed(2)));
  }, [subtotal, deliveryFee, taxesAndFees, discountValue]);

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col font-sans" id="shopping-cart-root">
      
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-12 h-20 bg-surface/85 dark:bg-surface-container/85 border-b border-outline-variant/30 shadow-sm backdrop-blur-xl">
        {/* Brand / Left Side */}
        <div className="flex items-center gap-6">
<button
  type="button"
  onClick={onContinueShopping}
  className="text-2xl md:text-[32px] font-extrabold text-[#a83300] tracking-tight hover:opacity-80 transition-opacity"
>
  FoodFlowAI
</button>
          
          <div className="hidden md:flex items-center gap-6 ml-8">
          </div>
        </div>

        {/* Actions / Right Side */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center justify-center p-2 rounded-full hover:bg-surface-container-high transition-colors text-secondary cursor-pointer">
            <Search className="w-5 h-5 text-on-surface-variant" />
          </button>

          <Link
  to="/login"
  className="text-[#a83300] font-bold text-sm hover:text-[#922c00] transition-colors hidden md:block"
>
  Sign In
</Link>
          

          {/* Profile image avatar wrapper */}
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant cursor-pointer ml-2">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGOGfs-s5Aaqs436NXLLAhbMDj4r0yUat3bbWQgaE-Q87lkE8zTy1dqfux1nX2AKV3WjpaJlxBtOtMY5FIpm2NYGha2KW19Jz8OfCGACxwR1_Bjzn_x1DtH46r_UalYQxE0WIFYXCH1BY5wBKnUTE5LjSXKUiI5QjAVoCtID-l0lhBS-VTfcm-R4KO_B2I6HJS65p1yN7XpRDGGEGxgnBsZ-tu6i1JLKszAlDgPFdXLMotVYmN4IN62K3y7jYsvSgIiaAwx68yg_Fm"
            />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-28 pb-24 px-4 md:px-12 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8">
        
        {/* Cart Items Section */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6 text-left">
          
          <div className="flex justify-between items-end border-b border-surface-variant pb-4" id="cart-header-row">
            <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight" id="cart-title">
              Your Cart
            </h1>
            <span className="text-lg font-bold text-secondary">
              {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          {/* Item List */}
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => (
              <div 
                key={item._id}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-outline-variant/40 flex gap-4 items-center group hover:shadow-[0_10px_30px_rgba(40,44,63,0.04)] transition-all duration-300"
                id={`cart-item-${item._id}`}
              >
                {/* Product Image */}
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container">
                  <img 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={item.image}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info and Quantity Controls */}
                <div className="flex-grow flex flex-col justify-between min-h-[96px]">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-extrabold text-on-surface group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs font-semibold text-secondary mt-0.5">
                        {item.customization}
                      </p>
                    </div>
                    {/* Delete Item Key */}
                    <button 
                      onClick={() => removeItem(item._id)}
                      aria-label="Remove item" 
                      className="text-secondary hover:text-red-500 transition-colors p-1 rounded-full hover:bg-neutral-50 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex justify-between items-end mt-4">
                    <span className="text-lg font-extrabold text-primary">
                      ${(item.price * item.quantity).toFixed(2)}
                      {item.quantity > 1 && (
                        <span className="text-[10px] text-secondary font-bold ml-1.5 font-sans">
                          (${item.price.toFixed(2)} each)
                        </span>
                      )}
                    </span>

                    {/* Quantity controls */}
                    <div className="flex items-center bg-surface-container-low rounded-full border border-outline-variant p-1">
                      <button 
                        onClick={() => updateQuantity(item._id, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-high text-secondary transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      
                      <span className="w-8 text-center text-sm font-bold text-on-surface font-mono select-none">
                        {item.quantity}
                      </span>
                      
                      <button 
                        onClick={() => updateQuantity(item._id, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-high text-secondary transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            ))}

            {cartItems.length === 0 && (
              <div className="py-16 text-center bg-white/80 backdrop-blur-md rounded-2xl border border-outline-variant/40 space-y-4">
                <p className="text-lg font-bold text-neutral-500">Your shopping cart is currently empty.</p>
                <button 
                  onClick={onContinueShopping}
                  className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-full shadow hover:bg-[#922c00] transition"
                >
                  Bring me to yummy delicacies
                </button>
              </div>
            )}
          </div>

          <div className="mt-4">
           <button
  onClick={() => navigate("/")}
  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-container transition-colors cursor-pointer"
>
  <ArrowLeft className="w-4 h-4" />
  <span>Continue Shopping</span>
</button>
          </div>

        </div>

        {/* Order Summary Column */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white/80 backdrop-blur-md border border-outline-variant rounded-2xl p-6 sticky top-28 flex flex-col gap-6 text-left shadow-sm">
            
            <h2 className="text-xl font-extrabold text-on-surface" id="summary-title">
              Order Summary
            </h2>

            {/* Promo Code Fields */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="Promo code (E.g. WELCOME20)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="flex-grow bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-xs font-bold text-on-surface focus:outline-none focus:border-primary transition-all placeholder:text-neutral-400 uppercase"
                />
                <button 
                  type="submit"
                  className="bg-[#dbdef8] text-[#161b2d] px-6 py-3 rounded-lg text-xs font-extrabold hover:bg-[#c2c5de] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {promoMessage && (
                <div className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 animate-fadeIn">
                  <Gift className="w-4 h-4 shrink-0 text-emerald-500" />
                  <span>{promoMessage}</span>
                </div>
              )}

              {promoError && (
                <p className="text-xs text-red-600 font-semibold text-left animate-fadeIn">
                  {promoError}
                </p>
              )}
            </form>

            {/* Bill Breakdown */}
            <div className="flex flex-col gap-3 text-xs font-bold text-secondary border-t border-surface-variant pt-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-on-surface font-extrabold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="text-on-surface font-extrabold">${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes &amp; Fees</span>
                <span className="text-on-surface font-extrabold">${taxesAndFees.toFixed(2)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-black">
                  <span>Coupon Discount ({appliedDiscount}%)</span>
                  <span>-${discountValue.toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Grand Total */}
            <div className="flex justify-between items-center border-t border-surface-variant pt-6 mt-2">
              <span className="text-lg font-bold text-on-surface">Total</span>
              <span className="text-2xl font-black text-primary font-mono">${finalTotal.toFixed(2)}</span>
            </div>

            {/* Action Checkout button */}
         <Link
  to="/checkout"
  className="w-full bg-[#a83300] text-white py-4 rounded-xl text-xs font-black hover:bg-[#922c00] flex items-center justify-center gap-2"
>
  <span>Proceed to Checkout</span>
  <ArrowRight className="w-4 h-4" />
</Link>

          </div>
        </div>

      </main>

     {/* Footer */}
<footer className="w-full py-12 px-4 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto bg-gray-900 mt-16 text-xs text-gray-300 rounded-t-xl" id="cart-view-footer">

  {/* Brand Column */}
  <div className="col-span-1 md:col-span-1 flex flex-col gap-4 text-left">
    <span className="text-2xl font-black text-red-500">
      FoodFlowAI
    </span>

    <p className="text-gray-400 mt-2 max-w-xs">
      Smart food ordering powered by AI. Fast delivery, better recommendations, and a seamless dining experience.
    </p>

    <p className="text-gray-500 mt-2">
      © {new Date().getFullYear()} FoodFlowAI. All rights reserved.
    </p>
  </div>

  {/* Navigation Links */}
  <div className="col-span-1 md:col-span-3 flex flex-wrap gap-x-8 gap-y-4 md:justify-end items-center">

    <Link
      to="/"
      className="hover:text-red-500 transition-colors font-medium"
    >
      Home
    </Link>

    <Link
      to="/dashboard"
      className="hover:text-red-500 transition-colors font-medium"
    >
      User Dashboard
    </Link>

    <Link
      to="/admin"
      className="hover:text-red-500 transition-colors font-medium"
    >
      Admin Dashboard
    </Link>

    <Link
      to="/cart"
      className="hover:text-red-500 transition-colors font-medium"
    >
      Cart
    </Link>

    <Link
      to="/login"
      className="hover:text-red-500 transition-colors font-medium"
    >
      Sign In
    </Link>

    <Link
      to="/register"
      className="hover:text-red-500 transition-colors font-medium"
    >
      Register
    </Link>

  </div>
</footer>

    </div>
  );
}
