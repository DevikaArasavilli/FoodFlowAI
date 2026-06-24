import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard, 
  ShoppingBag, 
  Tag, 
  Check, 
  Clock,
  Phone, 
  ChevronRight, 
  User, 
  ShieldCheck, 
  Percent, 
  Search, 
  Sparkles, 
  Truck,
  Plus,
  Minus,
  AlertCircle
} from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Delivery & Plan, 2: Payment, 3: Success Confirmation
  const [addressType, setAddressType] = useState('home'); // 'home', 'work', 'custom'
  const [deliveryNote, setDeliveryNote] = useState('Leave with concierge or at front desk.');
const [phone, setPhone] = useState("");
  const [customAddress, setCustomAddress] = useState('124 FoodFlowAI Avenue, Penthouse B, Downtown');
  const [savedAddresses, setSavedAddresses] = useState([]);
const [selectedAddress, setSelectedAddress] = useState(null);
  const [deliveryTime, setDeliveryTime] = useState('express'); // 'express', 'scheduled'
  const [selectedSlot, setSelectedSlot] = useState('7:00 PM - 7:30 PM');
  
  // Card Payment States
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'paypal', 'cod'
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardName, setCardName] = useState('JOHN DINER');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvv, setCardCvv] = useState('321');
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Promo system
  const [couponCode, setCouponCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('WELCOME20'); // Initial welcome promo
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('WELCOME20 applied: 20% discount on entire main course!');

  // Simulated Cart State
  const [cartItems, setCartItems] = useState([]); // Pricing calculations
const subtotal = Number(
  cartItems
    .reduce(
      (acc, item) =>
        acc +
        Number(item.price || 0) *
        Number(item.quantity || 1),
      0
    )
    .toFixed(2)
);

const deliveryFee =
  deliveryTime === "express"
    ? 5.99
    : 2.99;

const healthTax = Number(
  (subtotal * 0.05).toFixed(2)
);

const discountRate =
  appliedPromo === "WELCOME20"
    ? 0.20
    : appliedPromo === "APPETITE10"
    ? 0.10
    : 0;

const discountAmount = Number(
  (subtotal * discountRate).toFixed(2)
);

const totalAmount = Number(
  (
    subtotal +
    deliveryFee +
    healthTax -
    discountAmount
  ).toFixed(2)
);
console.log({
  subtotal,
  deliveryFee,
  healthTax,
  discountAmount,
  totalAmount,
});
// 5% health insurance & eco packaging levy
  useEffect(() => {
  const savedCart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const cartWithQuantity = savedCart.map(item => ({
    ...item,
    quantity: item.quantity || 1,
  }));

  setCartItems(cartWithQuantity);

  fetchAddresses();
}, []);
const fetchAddresses = async () => {
  try {
const res = await API.get("/address");
    console.log("Addresses:", res.data);

    setSavedAddresses(res.data.addresses);

    const defaultAddress =
      res.data.addresses.find(
        addr => addr.isDefault
      );

    if (defaultAddress) {
  setSelectedAddress(defaultAddress);
  setPhone(defaultAddress.phone);
}else if (res.data.addresses.length > 0) {
      setSelectedAddress(
        res.data.addresses[0]
      );
      setPhone(res.data.addresses[0].phone);
    }

  } catch (err) {
    console.log(err);
  }
};
console.log("Cart Items:", cartItems);
  // Apply 20% discount if WELCOME20 is active, or 10% if APPETITE10 is active
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();
    if (cleanCode === 'WELCOME20') {
      setAppliedPromo('WELCOME20');
      setPromoSuccess('Promo WELCOME20 applied successfully! 20% off your delicacies.');
      setPromoError('');
    } else if (cleanCode === 'APPETITE10') {
      setAppliedPromo('APPETITE10');
      setPromoSuccess('Promo APPETITE10 applied successfully! 10% off your delicacies.');
      setPromoError('');
    } else {
      setPromoError('Oops! This FoodFlowAI coupon code does not exist.');
      setPromoSuccess('');
    }
  };

  const updateQuantity = (id, amount) => {
    setCartItems(prev => prev.map(item => {
      if (item._id === id) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item._id !== id));
  };
const triggerOrderPlacement = async () => {
  try {
    console.log("Cart Items:", cartItems);

console.log({
  subtotal,
  deliveryFee,
  healthTax,
  discountAmount,
  totalAmount
});
const orderData = {
  items: cartItems,
  subtotal,
  deliveryFee,
  tax: healthTax,
  discount: discountAmount,
  total: totalAmount,

  address: selectedAddress
    ? `${selectedAddress.house},
       ${selectedAddress.area},
       ${selectedAddress.city},
       ${selectedAddress.state} - ${selectedAddress.pincode}`
    : "",

  phone: selectedAddress?.phone,

  paymentMethod,
}
    const response = await API.post(
      "/orders",
      orderData
    );
    console.log("ORDER DATA:", orderData);
    console.log(
  "PHONE BEFORE SAVE:",
  selectedAddress?.phone
);

console.log(
  "NAME BEFORE SAVE:",
  selectedAddress?.fullName
);
localStorage.setItem(
  "lastOrder",
  JSON.stringify({
    ...response.data.order,

    subtotal,
    deliveryFee,
    tax: healthTax,
    discount: discountAmount,
    total: totalAmount,

    phone: selectedAddress?.phone,
    fullName: selectedAddress?.fullName,
  })
);
console.log(
  "LAST ORDER SAVED:",
  JSON.parse(localStorage.getItem("lastOrder"))
);
    // Clear cart
    localStorage.removeItem("cart");

    // Go to success page
    navigate("/success");

  } catch (error) {
  console.log("Backend Error:", error.response?.data);

  alert("Failed to place order");
}
};
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen pt-24 pb-16 font-sans select-none" id="checkout-view-root">
      {/* Dynamic Top Navigation Header */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-12 h-20 bg-surface/85 backdrop-blur-xl border-b border-white/20 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
       onClick={() => navigate("/cart")}
            className="p-2 bg-surface-container hover:bg-surface-container-high rounded-full text-on-surface hover:text-primary transition-all cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
<span className="text-3xl font-extrabold text-red-600 tracking-tight">
  FoodFlowAI
</span>          <span className="text-[11px] font-bold bg-primary-fixed uppercase tracking-wider text-primary px-3 py-1 rounded-full hidden sm:-block border border-primary/10">
            Checkout Center
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold text-secondary">Securing Session</span>
          </div>
          <img 
            alt="User avatar icon" 
            className="w-10 h-10 rounded-full border border-outline-variant object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuACVjcucj8y92l8vHD7f_oiImXBfrF_Ln2VZDKr5yKWx_uAJAJty3JkCbFHLkk0j-hmWZ0a1WkSnIt3U-lVkKplRSO7Jp7w4prJWLWuVCSLX2gookT3KsKHhguWlcG2OJZh1TV-SE-rLazc9UMmIWALLcPIoulJ5ILZUlwcRjEFqu7Gc2VDyxxY85kCiNJ4dn9ssaKW0ejNvRLV4WPyYJXHUaSvU0DMBG9B1ny9CKAD2VkPnj6HLJm0bD27pORS7MRUV15NaibgxmVS" 
          />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 md:px-12">
        <AnimatePresence mode="wait">
          {step <= 2 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 text-left">
              {/* Left Column: Form Details */}
              <div className="lg:col-span-7 space-y-8">
                
                {/* Stepper Status Headroom */}
                <div className="flex items-center justify-between pb-6 border-b border-outline-variant">
                  <div className="space-y-1">
                    <h1 className="text-2xl md:text-3xl font-black text-on-surface tracking-tight">
                      Gourmet Secure Checkout
                    </h1>
                    <p className="text-xs text-secondary font-semibold">
                      Please calibrate the checkout options below to schedule your delivery.
                    </p>
                  </div>

                  {/* Tiny step display */}
                  <div className="flex items-center gap-2">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 1 ? 'bg-primary text-white' : 'bg-emerald-500 text-white'}`}>
                      {step === 1 ? '1' : '✓'}
                    </span>
                    <div className="w-8 h-0.5 bg-outline-variant"></div>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 2 ? 'bg-primary text-white' : 'bg-neutral-100 text-secondary'}`}>
                      2
                    </span>
                  </div>
                </div>

                {/* STEP 1: Delivery addresses & Schedule */}
                {step === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="space-y-6"
                    id="checkout-step-1"
                  >
                    {/* Section 1.1: Delivery Address Selectors */}
                    <div className="space-y-4">
                      <h2 className="text-sm font-extrabold text-on-surface uppercase tracking-wider flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        1. Delivery Shipping Address
                      </h2>
<div className="space-y-3">
  {savedAddresses.length === 0 ? (
    <div className="p-4 bg-gray-100 rounded-xl text-sm">
      No saved addresses found.
    </div>
  ) : (
    savedAddresses.map((address) => (
      <button
        key={address._id}
        onClick={() => {
  setSelectedAddress(address);
  setPhone(address.phone);
}}
        className={`w-full p-4 rounded-xl border text-left ${
          selectedAddress?._id === address._id
            ? "border-red-500 bg-red-50"
            : "border-gray-200"
        }`}
      >
        <h4 className="font-bold">
          {address.fullName}
        </h4>

        <p className="text-xs text-gray-600">
          {address.house}, {address.area}
        </p>

        <p className="text-xs text-gray-600">
          {address.city}, {address.state}
        </p>

        <p className="text-xs text-gray-600">
          {address.pincode}
        </p>

        <p className="text-xs text-gray-600">
          {address.phone}
        </p>

        {address.isDefault && (
          <span className="text-green-600 text-xs font-bold">
            Default Address
          </span>
        )}
      </button>
    ))
  )}
</div>
                    </div>

                    {/* Contact details */}
                    <div className="space-y-3">
                      <label className="block text-[11px] uppercase font-bold text-secondary">
                        Secure Contact Phone Number
                      </label>
                      <div className="flex items-center gap-2 bg-white rounded-xl border border-outline-variant overflow-hidden pl-3">
                        <Phone className="w-4 h-4 text-neutral-400" />
                        <input
  type="tel"
  value={phone}
  readOnly
  className="w-full bg-transparent border-none text-xs font-semibold p-3.5 outline-none"
/></div>
                    </div>

                    {/* Section 1.2: Shipping Speed / Plan options */}
                    <div className="space-y-4 pt-4 border-t border-outline-variant/60">
                      <h2 className="text-sm font-extrabold text-on-surface uppercase tracking-wider flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        2. Shipping Speed & Timetable
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className={`p-4 rounded-xl border cursor-pointer flex items-start gap-3 duration-150 ${
                          deliveryTime === 'express' 
                            ? 'bg-primary/5 border-primary' 
                            : 'bg-white border-outline-variant'
                        }`}>
                          <input 
                            type="radio" 
                            name="deliveryTime" 
                            checked={deliveryTime === 'express'}
                            onChange={() => setDeliveryTime('express')}
                            className="mt-1 text-primary focus:ring-primary"
                          />
                          <div>
                            <span className="text-xs font-black block">🚀 Gourmet Express Delivery</span>
                            <span className="text-[10px] text-secondary font-semibold mt-1 block">
                              Arrives hot in 15 - 25 mins • $5.99
                            </span>
                          </div>
                        </label>

                        <label className={`p-4 rounded-xl border cursor-pointer flex items-start gap-3 duration-150 ${
                          deliveryTime === 'scheduled' 
                            ? 'bg-primary/5 border-primary' 
                            : 'bg-white border-outline-variant'
                        }`}>
                          <input 
                            type="radio" 
                            name="deliveryTime" 
                            checked={deliveryTime === 'scheduled'}
                            onChange={() => setDeliveryTime('scheduled')}
                            className="mt-1 text-primary focus:ring-primary"
                          />
                          <div>
                            <span className="text-xs font-black block">🗓️ Precision Scheduled Slot</span>
                            <span className="text-[10px] text-secondary font-semibold mt-1 block">
                              Arrange for custom time limits today • $2.99
                            </span>
                          </div>
                        </label>
                      </div>

                      {deliveryTime === 'scheduled' && (
                        <div className="p-4 bg-white border border-outline-variant rounded-2xl grid grid-cols-2 gap-3">
                          {['6:30 PM - 7:00 PM', '7:00 PM - 7:30 PM', '7:30 PM - 8:00 PM', '8:00 PM - 8:30 PM'].map((slot) => (
                            <button 
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`py-3.5 px-2 text-center text-xs font-bold rounded-xl border cursor-pointer duration-100 ${
                                selectedSlot === slot 
                                  ? 'bg-black text-white border-black' 
                                  : 'bg-surface border-outline-variant text-on-surface hover:bg-neutral-50'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Delivery Directions Textarea */}
                    <div className="space-y-3 pt-4 border-t border-outline-variant/60">
                      <label className="block text-[11px] uppercase font-bold text-secondary">
                        Instructions / Directions for Courier
                      </label>
                      <textarea 
                        value={deliveryNote}
                        onChange={(e) => setDeliveryNote(e.target.value)}
                        placeholder="E.g. ringing instructions, gate passcode, porch options..."
                        className="w-full bg-white text-xs font-semibold p-4 rounded-xl border border-outline-variant focus:border-primary outline-none h-20 resize-none"
                      />
                    </div>

                    {/* CTA Button to next step */}
                    <button 
                      onClick={() => setStep(2)}
className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-sm font-black shadow-lg flex justify-center items-center gap-2"                    >
                      <span>Proceed to Payment Option</span>
                      <ChevronRight className="w-4.5 h-4.5" />
                    </button>

                  </motion.div>
                )}

                {/* STEP 2: Secure Payment Information */}
                {step === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="space-y-6"
                    id="checkout-step-2"
                  >
                    <div className="space-y-4">
                    <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                       <CreditCard className="w-5 h-5 text-red-600" />
                        3. Secure Payment Infrastructure
                      </h2>

                      {/* Payment Method Selectors */}
                      <div className="grid grid-cols-3 gap-3">
                        {['card', 'paypal', 'cod'].map((method) => (
                          <button 
                            key={method}
                            onClick={() => setPaymentMethod(method)}
                            className={`p-4 rounded-xl text-center border cursor-pointer duration-150 capitalize flex flex-col items-center gap-1.5 ${
                              paymentMethod === method 
                                ? 'bg-primary/5 border-primary font-black shadow-sm' 
                                : 'bg-white border-outline-variant text-secondary'
                            }`}
                          >
                            <span className="text-lg">
                              {method === 'card' ? '💳' : method === 'paypal' ? '🅿️' : '💵'}
                            </span>
                            <span className="text-xs font-bold">
                              {method === 'card' ? 'Credit Card' : method === 'paypal' ? 'PayPal' : 'Cash on Delivery'}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Interactive Credit Card Mockup display */}
                      {paymentMethod === 'card' && (
                        <div className="space-y-6">
                          
                          {/* Realistic Animated Card Render */}
                          <div 
                            className="relative w-full max-w-[340px] h-[200px] mx-auto rounded-2xl bg-gradient-to-tr from-neutral-900 via-[#1e1c1b] to-neutral-800 p-6 shadow-2xl text-white font-mono flex flex-col justify-between cursor-pointer group"
                            onClick={() => setIsCardFlipped(!isCardFlipped)}
                            title="Click to flip card"
                          >
                            <AnimatePresence mode="wait">
                              {!isCardFlipped ? (
                                <motion.div 
                                  key="front" 
                                  className="w-full h-full flex flex-col justify-between"
                                  initial={{ rotateY: -90, opacity: 0 }}
                                  animate={{ rotateY: 0, opacity: 1 }}
                                  exit={{ rotateY: 90, opacity: 0 }}
                                >
                                  <div className="flex justify-between items-start">
                                    <span className="text-[10px] tracking-widest font-bold opacity-60">FOODFLOWAI PREMIER</span>
                                    <span className="text-base font-black italic text-amber-500">VISA</span>
                                  </div>

                                  {/* Chip Icon */}
                                  <div className="w-10 h-7 bg-amber-400/25 rounded-md border border-amber-300/40 relative overflow-hidden" />

                                  <div className="space-y-3">
                                    <div className="text-lg tracking-[0.18em] font-medium truncate">
                                      {cardNumber || '•••• •••• •••• ••••'}
                                    </div>
                                    <div className="flex justify-between items-end">
                                      <div className="text-left">
                                        <span className="text-[8px] opacity-40 uppercase block">Card Holder</span>
                                        <span className="text-xs tracking-wider truncate block uppercase max-w-[170px]">{cardName || 'YOUR NAME'}</span>
                                      </div>
                                      <div className="text-right">
                                        <span className="text-[8px] opacity-40 uppercase block">Expires</span>
                                        <span className="text-xs block">{cardExpiry || 'MM/YY'}</span>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              ) : (
                                <motion.div 
                                  key="back" 
                                  className="w-full h-full flex flex-col justify-between py-2"
                                  initial={{ rotateY: 90, opacity: 0 }}
                                  animate={{ rotateY: 0, opacity: 1 }}
                                  exit={{ rotateY: -90, opacity: 0 }}
                                >
                                  <div className="w-full h-8 bg-black absolute top-4 left-0" />
                                  <div className="pt-10 flex justify-end pr-4">
                                    <div className="bg-neutral-700 text-black px-3 py-1 font-bold text-xs rounded tracking-widest text-right w-24">
                                      {cardCvv || '•••'}
                                    </div>
                                  </div>
                                  <span className="text-[7px] text-center opacity-40 leading-snug">
                                    Authorized signature not-transferable. Valid only inside FoodFlowAI network frameworks. Securing through SSL verified layers.
                                  </span>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Inputs of Card details */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2 space-y-1.5">
                              <label className="block text-[10px] uppercase font-bold text-secondary">Cardholder Name</label>
                              <input 
                                type="text"
                                value={cardName}
                                onChange={(e) => setCardName(e.target.value)}
                                className="w-full bg-white text-xs font-semibold p-3.5 rounded-xl border border-outline-variant outline-none"
                              />
                            </div>

                            <div className="col-span-2 space-y-1.5">
                              <label className="block text-[10px] uppercase font-bold text-secondary">Card Number</label>
                              <input 
                                type="text"
                                maxLength={19}
                                value={cardNumber}
                                onChange={(e) => setCardNumber(e.target.value)}
                                className="w-full bg-white text-xs font-semibold p-3.5 rounded-xl border border-outline-variant outline-none font-mono"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="block text-[10px] uppercase font-bold text-secondary">Expiry Date</label>
                              <input 
                                type="text"
                                maxLength={5}
                                placeholder="MM/YY"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                className="w-full bg-white text-xs font-semibold p-3.5 rounded-xl border border-outline-variant outline-none font-mono"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="block text-[10px] uppercase font-bold text-secondary">CVV Secure</label>
                              <input 
                                type="password"
                                maxLength={3}
                                value={cardCvv}
                                onFocus={() => setIsCardFlipped(true)}
                                onBlur={() => setIsCardFlipped(false)}
                                onChange={(e) => setCardCvv(e.target.value)}
                                className="w-full bg-white text-xs font-semibold p-3.5 rounded-xl border border-outline-variant outline-none font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'paypal' && (
                        <div className="p-6 bg-blue-50/40 border border-blue-200/50 rounded-2xl space-y-3 text-center">
                          <span className="text-4xl">🅿️</span>
                          <h4 className="text-xs font-black text-blue-900">PayPal Fast Express Checkout</h4>
                          <p className="text-[11px] text-blue-800/80 max-w-xs mx-auto">
                            You will be redirected safely to PayPal login gateway to confirm your appetite fund transfers.
                          </p>
                        </div>
                      )}

                      {paymentMethod === 'cod' && (
                        <div className="p-6 bg-neutral-100 border border-outline-variant rounded-2xl space-y-3 text-center">
                          <span className="text-4xl">💵</span>
                          <h4 className="text-xs font-black text-on-surface">Cash On Delivery Option</h4>
                          <p className="text-[11px] text-secondary max-w-xs mx-auto">
                            Hand over physical legal tender of credit to the CulinaSwift dispatch driver when they hand over the hot dishes.
                          </p>
                        </div>
                      )}

                    </div>

                    {/* Back and Confirm Order actions footer */}
                    <div className="flex gap-4 pt-4 border-t border-outline-variant/60">
                      <button 
                        onClick={() => setStep(1)}
                        className="w-1/3 border border-outline-variant text-secondary hover:bg-neutral-100 py-4 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                      >
                        Back
                      </button>

                      <button
  onClick={triggerOrderPlacement}
  className="w-2/3 bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-sm font-black shadow-lg flex justify-center items-center gap-2 cursor-pointer transition-transform duration-150 hover:scale-[1.01]"
>
  <ShieldCheck className="w-5 h-5 text-white" />
  <span>Place Order</span>
</button>
                    </div>

                  </motion.div>
                )}

              </div>

              {/* Right Column: Order Review Bill Summary */}
              <div className="lg:col-span-5 bg-white border border-outline-variant rounded-3xl p-6 shadow-sm h-fit space-y-6">
                
                <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                  <h3 className="text-xs uppercase font-extrabold text-secondary tracking-widest flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-primary" />
                    Review Your Basket
                  </h3>
                  <span className="text-xs font-bold text-primary">
                    {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
                  </span>
                </div>

                {/* Basket List */}
                <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                  {cartItems.map((item) => (
                    <div key={item._id} className="flex justify-between items-center gap-3">
                      <div className="flex items-center gap-3">
                        <img 
                          alt={item.name} 
                          src={item.image} 
                          className="w-11 h-11 rounded-lg object-cover bg-neutral-100 shrink-0" 
                        />
                        <div className="text-left">
                          <h4 className="text-xs font-black text-on-surface line-clamp-1">{item.name}</h4>
                          <p className="text-[11px] text-secondary font-bold mt-0.5">${item.price.toFixed(2)} each</p>
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center gap-2.5 shrink-0">
                        <button 
                          onClick={() => updateQuantity(item._id, -1)}
                          className="p-1 rounded-md bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black font-mono w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item._id, 1)}
                          className="p-1 rounded-md bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {cartItems.length === 0 && (
                    <div className="py-6 text-center text-xs text-neutral-400 font-bold">
                      Your bag is completely empty.
                    </div>
                  )}
                </div>

                {/* Promotional Coupon Field block */}
                <div className="pt-4 border-t border-outline-variant space-y-3">
                  <h4 className="text-[10px] uppercase font-bold text-secondary tracking-wider text-left">
                    Apply Exclusive FoodFlowAI Promos
                  </h4>

                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="WELCOME20 or APPETITE10"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full bg-neutral-50 text-xs font-bold px-3.5 py-2.5 rounded-xl border border-outline-variant focus:outline-none uppercase"
                    />
                    <button 
                      type="submit"
                      className="bg-black hover:bg-neutral-800 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors"
                    >
                      Apply
                    </button>
                  </form>

                  {promoError && (
                    <div className="flex items-center gap-1.5 text-xs text-red-600 font-bold">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{promoError}</span>
                    </div>
                  )}

                  {promoSuccess && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>{promoSuccess}</span>
                    </div>
                  )}
                </div>

                {/* Billing Summary list */}
                <div className="pt-4 border-t border-outline-variant space-y-2 text-xs font-bold text-left pt-6">
                  <div className="flex justify-between text-secondary">
                    <span>Gourmet Subtotal</span>
                    <span className="text-on-surface">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-secondary">
                    <span>Eco Shipping & Delivery</span>
                    <span className="text-on-surface">${deliveryFee.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-secondary">
                    <span>Eco Packaging & Health Levy</span>
                    <span className="text-on-surface">${healthTax.toFixed(2)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600 font-black">
                      <span className="flex items-center gap-1">
                        <Percent className="w-3 h-3" />
                        Gourmet Coupon ({appliedPromo})
                      </span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Absolute Total and Safe lock symbol */}
                  <div className="flex justify-between pt-4 border-t border-neutral-100 text-base font-black text-on-surface">
                    <span>Total Amount due</span>
                    <span className="text-primary text-lg font-mono">${totalAmount.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-neutral-50 rounded-xl p-3 text-[10px] text-gray-500 font-semibold flex items-center gap-2">
                  <span className="text-lg">🔒</span>
                  <span>Payments are fully encrypted through multi-session bank certified SSL models.</span>
                </div>

              </div>
            </div>
          ) : (
            
            /* STEP 3: Animated Success Confirmation page */
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-xl mx-auto bg-white border border-outline-variant rounded-3xl p-8 shadow-2xl text-center space-y-8"
              id="checkout-step-3-success"
            >
              
              {/* Green check pulse block */}
              <div className="relative w-24 h-24 mx-auto bg-emerald-100 rounded-full flex items-center justify-center">
                <Check className="w-12 h-12 text-emerald-600" />
                <span className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping" />
              </div>

              {/* Congratulatory texts */}
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-black text-on-surface tracking-tight">
                  Dispatched! Order Secured
                </h2>
                <p className="text-xs text-secondary font-bold max-w-sm mx-auto">
                  Your kitchen order is certified! Chefs are actively crafting your healthy delicacies with absolute care.
                </p>
              </div>

              {/* Tracking timeline */}
              <div className="bg-neutral-50 rounded-2xl p-5 border border-outline-variant/60 text-left space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-neutral-100">
                  <div>
                    <span className="text-[10px] text-secondary font-bold uppercase">Estimated delivery ETA</span>
                    <p className="text-base font-black text-primary mt-0.5">18 - 25 Minutes (Express)</p>
                  </div>
                  <Clock className="w-6 h-6 text-[#922c00]" />
                </div>

                <div className="flex justify-between items-center text-xs font-bold text-on-surface">
                  <span>Courier Representative:</span>
                  <span className="text-primary italic">Marcus Speedy</span>
                </div>

                <div className="flex justify-between items-center text-xs font-bold text-on-surface">
                  <span>Delivery destination:</span>
                  <span className="truncate max-w-[200px] text-secondary">
                    {addressType === 'home' ? '124 FoodFlowAI Avenue, Penthouse B' : customAddress}
                  </span>
                </div>
              </div>

              {/* Interactive Status Timeline */}
              <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-black uppercase text-neutral-400">
                <div className="space-y-2 text-emerald-600">
                  <div className="h-2 bg-emerald-500 rounded-full" />
                  <span>Placed ✓</span>
                </div>
                <div className="space-y-2 text-primary">
                  <div className="h-2 bg-primary rounded-full animate-pulse" />
                  <span>Preparing</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-neutral-200 rounded-full" />
                  <span>Courier</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-neutral-200 rounded-full" />
                  <span>Delivered</span>
                </div>
              </div>

              {/* Action utilities */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button 
                  onClick={onBack}
                  className="w-full sm:w-1/2 border border-outline-variant hover:bg-neutral-100 text-xs font-extrabold py-3.5 rounded-xl cursor-pointer duration-150 text-secondary"
                >
                  Explore FoodFlowAI bar items
                </button>

                <button 
                  onClick={onBack}
                  className="w-full sm:w-1/2 bg-primary text-white text-xs font-extrabold py-3.5 rounded-xl cursor-pointer duration-150 hover:bg-[#922c00]"
                >
                  Return to Dashboard
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
