import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle, 
  Clock, 
  MapPin, 
  CreditCard, 
  ArrowLeft, 
  Check, 
  Truck, 
  Utensils, 
  Printer, 
  Share2, 
  Star, 
  MessageSquare, 
  PhoneCall,
  Send,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Heart,
  FileText,
  X
} from 'lucide-react';

export default function OrderSuccess({ orderDetails, onBackToMenu }) {
  const navigate = useNavigate();
  // If no orderDetails are passed, use the gorgeous default fallback values matching user's exact HTML items
  const fallbackDetails = {
    orderId: "FF-409852",
    restaurantName: "Gourmet Artisan Lounge",
    items: [
      {
        name: "Artisan Truffle Beef Burger",
        price: 18.50,
        qty: 1,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq4eeSGeMWVt9Bj2xpH8tYLOjZ2aP6MpYkCQNqYLnO1faJJDmDsBInPDljcsrA8tKXTY_yaBAK8bPtMmbdWOkNDh7eBeVqXndsajwWqXkxAhU5LaaWSNNrqbuH_HD2McECmYhuz49W5m5yIB2w2fQd3-SSe666R2KgtfCdUGJg2BzGgRd4saz5cPGU6OCcDi-VKlX-SzQHyr1GPRo7EkyqiYdtM4hxaBrrv25Hp3JnVAuOhM8Q6HZOsy4gfdRbbBbcmFlew15wf8pO"
      },
      {
        name: "Crispy Sweet Potato Fries",
        price: 6.00,
        qty: 1,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeuoy8-H2nQbCXMRbFJInvxM9HMVbiIl7j4ptLq0_SLzpqEDtQz9VRGSc2F9Z97tlWhE27oIduguk_XLyS2g_YjuptebRyVG9QWm_nwTRLHwmSAAq5AIhWk4vkvriQKmLEqgC76Reg8EkPVQYh-OpCTFzt8SVTm3Nu5NAlGozVFBUO1zgAZo1QhDEQyz-00u3RtOEax9OspQNRRiJqPNC4y1SFtdh7Trn_fuOgM4S27DIX_YbK95RMt6YJFp8gnBj_Z96HBxmGuSUO"
      }
    ],
    address: "123 Culinary Boulevard, Apt 4B, Food District, FL 33101",
    subtotal: 24.50,
    deliveryFee: 2.99,
    tax: 3.15,
    total: 30.64,
    paymentMethod: "Credit / Debit Card",
   courierName: "Marcus Speedy",
estimatedTime: "18-25 Mins"};

const savedOrder = JSON.parse(
  localStorage.getItem("lastOrder")
) || {};

const order = {
  ...fallbackDetails,
  ...savedOrder,
  items: savedOrder.items || fallbackDetails.items,
};

const estimatedTime =
  order.deliveryType === "scheduled"
    ? "30-45 Mins"
    : "15-25 Mins";
console.log(
  JSON.stringify(savedOrder, null, 2)
);
console.log("Subtotal:", order.subtotal);
console.log("Delivery:", order.deliveryFee);
console.log("Tax:", order.tax);
console.log("Discount:", order.discount);
console.log("Total:", order.total);
  // --- States ---
  const [currentStep, setCurrentStep] = useState(1); // 0: Placed, 1: Preparing, 2: Dispatched, 3: Delivered
  const [etaLeft, setEtaLeft] = useState(22); // Countdown starting point
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'courier', text: `Hi there! I am Marcus, your FoodFlowAI dispatcher. I am heading to the kitchen to gather your high-fidelity warm delicacies! 🚴‍♂️`, time: 'Just now' }
  ]);
  const [userInputMessage, setUserInputMessage] = useState('');
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [isShared, setIsShared] = useState(false);

  // Auto-progress simulated timeline
  useEffect(() => {
    const progressTimer = setTimeout(() => {
      if (currentStep < 3) {
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        
        // Add automated dispatch alert messages
        if (nextStep === 2) {
          setChatMessages(prev => [
            ...prev,
            { sender: 'courier', text: `Delicious news! Your Artisan Truffle Beef Burger and Sweet Potato Fries have been loaded safely in my heat-secure container. En-route now! 🚀`, time: 'Just now' }
          ]);
          setEtaLeft(12);
        } else if (nextStep === 3) {
          setChatMessages(prev => [
            ...prev,
            { sender: 'courier', text: `I have arrived at 123 Culinary Boulevard! Handing your gorgeous hot box over to the concierge desk as requested. Enjoy! 🍽️✨`, time: 'Just now' }
          ]);
          setEtaLeft(0);
        }
      }
    }, 15000); // Progress milestone every 15 seconds for demonstration purposes

    return () => clearTimeout(progressTimer);
  }, [currentStep]);

  // Countdown timer simulation
  useEffect(() => {
    if (etaLeft > 0) {
      const countdown = setInterval(() => {
        setEtaLeft(prev => (prev > 1 ? prev - 1 : 1));
      }, 60000);
      return () => clearInterval(countdown);
    }
  }, [etaLeft]);

  // Feedback Tags Selection
  const feedbackTagsOptions = [
    "🔥 Served Piping Hot",
    "⚡ Lightning Express Delivery",
    "🌿 Perfect Nutrient Match",
    "💼 Pristine Eco-Packaging",
    "👤 Courteous Dispatcher"
  ];

  const toggleFeedbackTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!userInputMessage.trim()) return;

    const userMsg = userInputMessage.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: 'Just now' }]);
    setUserInputMessage('');

    // Simulated responses from Marcus
    setTimeout(() => {
      let reply = "Understood! Cooking up speed for you.";
      if (userMsg.toLowerCase().includes('hot') || userMsg.toLowerCase().includes('warm')) {
        reply = "Absolutely! My dispatch bag has direct thermal layers. Your Truffle Bruschetta and gourmet burger will stay exceptionally snug!";
      } else if (userMsg.toLowerCase().includes('bell') || userMsg.toLowerCase().includes('ring')) {
        reply = "Will do! I'll leave the container silently at your door and send a photo update.";
      } else if (userMsg.toLowerCase().includes('where') || userMsg.toLowerCase().includes('status')) {
        reply = `I am currently crossing Carver Avenue, traffic is light! Estimated arrival is about ${etaLeft} minutes.`;
      } else {
        reply = "Got it! FoodFlowAI ensures your culinary goals are protected. Have an amazing feast! 🌟";
      }

      setChatMessages(prev => [...prev, { sender: 'courier', text: reply, time: 'Just now' }]);
    }, 1500);
  };

  const submitReview = (e) => {
    e.preventDefault();
    setReviewSubmitted(true);
  };
const handleShare = async () => {
  if (navigator.share) {
    await navigator.share({
      title: "FoodFlowAI Order",
      text: `Order ${order.orderId}`,
      url: window.location.href,
    });
  }
};

  return (
    <div className="bg-[#faf8ff] text-[#191b25] font-sans antialiased min-h-screen relative pb-24" id="order-success-view-root">
      
      {/* Top Sticky Minimal Brand Header */}
      <header className="sticky top-0 left-0 w-full z-40 bg-white/95 backdrop-blur-xl border-b border-[#e1e2ef]/75 shadow-sm h-20 flex justify-between items-center px-4 md:px-12 max-w-7xl mx-auto rounded-b-xl">
        <div className="flex items-center gap-4">
          <button 
            type="button"
            onClick={() => navigate("/")}
            className="text-[#5a5d73] hover:text-[#f97316] transition-colors p-2.5 rounded-full hover:bg-[#e1e2ef]/40 flex items-center justify-center cursor-pointer"
            id="back-button-header"
            aria-label="Back to diner lounge"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-black text-[#f97316] tracking-tight hover:opacity-90 transition-opacity">
              FoodFlowAI
            </span>
            <span className="text-[10px] font-black bg-[#ffdbd0] text-[#f97316] border border-[#f97316]/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              SUCCESS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:block text-xs font-bold text-[#5a5d73] uppercase tracking-wide">
            Transaction Secured🔒
          </span>
          <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        
        {/* Stepper progress block */}
        <div className="w-full bg-white border border-[#e1e2ef]/85 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-[42px] left-[15%] right-[15%] h-1 bg-[#e1e2ef]" />
          
          {/* Dynamic Fill bar */}
          <div 
            className="absolute top-[42px] left-[15%] h-1 bg-[#f97316] transition-all duration-1000" 
            style={{ width: `${currentStep * 23.3 + 15}%` }}
          />

          <div className="flex justify-between items-center relative z-10">
            {/* Step 1: Cart */}
            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-[#f97316] text-white flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <span className="text-[11px] font-bold text-[#f97316] mt-2 uppercase tracking-tight">Cart</span>
            </div>

            {/* Step 2: Checkout */}
            <div className="flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-[#f97316] text-white flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <span className="text-[11px] font-bold text-[#f97316] mt-2 uppercase tracking-tight">Checkout</span>
            </div>

            {/* Step 3: Done */}
            <div className="flex flex-col items-center">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 font-mono font-bold text-xs ${
                currentStep >= 3 
                  ? 'bg-[#f43f5e] text-white shadow-lg shadow-rose-400/30' 
                  : 'bg-[#f97316] text-white ring-4 ring-orange-200'
              }`}>
                {currentStep >= 3 ? <Check className="w-5 h-5 stroke-[3]" /> : "3"}
              </div>
              <span className={`text-[11px] font-extrabold mt-2 uppercase tracking-tight ${
                currentStep >= 3 ? 'text-[#f43f5e]' : 'text-[#f97316] animate-pulse'
              }`}>
                Done ✓
              </span>
            </div>
          </div>
        </div>

        {/* Outer Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Large Panel: Order Status Map, Courier Chat & Rating Box */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Success Celebration Card */}
            <motion.div 
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white border border-[#e1e2ef]/85 rounded-2xl p-6 shadow-md text-center space-y-4 relative overflow-hidden"
            >
              {/* Confetti effect style background ribbon */}
              <div className="absolute -top-12 -left-12 w-24 h-24 bg-orange-100 rounded-full blur-2xl opacity-60" />
              <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-rose-100 rounded-full blur-2xl opacity-60" />

              <div className="inline-flex w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border-2 border-emerald-400 p-2.5 relative">
                <CheckCircle className="w-10 h-10 stroke-[2]" />
                <span className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping" />
              </div>

              <div className="space-y-1">
                <h2 className="text-xl md:text-2xl font-black text-[#191b25] tracking-tight">
                  Dispatched! Order Secured
                </h2>
                <p className="text-xs text-[#5a5d73] font-medium max-w-md mx-auto">
                  We have secured your gourmet cuisine parameters. Chefs are cooking with absolute compliance to your active dietary profile.
                </p>
                <div className="inline-block bg-[#f2f3ff] text-[#5a5d73] border border-[#e1e2ef]/80 px-3.5 py-1 rounded-full text-[11px] font-black tracking-wider uppercase mt-2">
                  Order ID: <span className="text-[#f97316] font-mono">{order.orderId}</span>
                </div>
              </div>
            </motion.div>

            {/* Interactive Timeline Tracking Card */}
            <div className="bg-white border border-[#e1e2ef]/85 rounded-2xl p-6 shadow-md space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-[#e1e2ef]/60">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-[#f97316]" />
                  <h3 className="text-sm font-black text-[#191b25] tracking-tight">Live Dispatch Intelligence</h3>
                </div>
                
                <div className="text-right">
  <span className="text-[10px] text-[#5a5d73] uppercase font-black block">
    {estimatedTime}
  </span>

  <p className="text-sm font-black text-[#f43f5e] mt-0.5">
    {etaLeft > 0
      ? `${etaLeft} Minutes`
      : "Arrived at doorstep!"}
  </p>
</div>
              </div>

              {/* Status Graphic Tracker */}
              <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold uppercase text-[#5a5d73]">
                
                <div className="space-y-2">
                  <div className="h-2 rounded-full bg-emerald-500 shadow-sm" />
                  <span className="text-emerald-600 font-extrabold flex items-center justify-center gap-1">
                    Placed <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                </div>

                <div className="space-y-2">
                  <div className={`h-2 rounded-full transition-all duration-500 ${
                    currentStep >= 1 ? 'bg-emerald-500 shadow-sm' : 'bg-[#e1e2ef]'
                  }`} />
                  <span className={`${currentStep >= 1 ? 'text-emerald-600 font-extrabold' : 'text-[#5a5d73]'} flex items-center justify-center gap-1`}>
                    Preparing {currentStep === 1 && "🍳"}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className={`h-2 rounded-full transition-all duration-500 ${
                    currentStep >= 2 ? 'bg-emerald-500 shadow-sm' : 'bg-[#e1e2ef]'
                  }`} />
                  <span className={`${currentStep >= 2 ? 'text-emerald-600 font-extrabold' : 'text-[#5a5d73]'} flex items-center justify-center gap-1`}>
                    Courier {currentStep === 2 && "🚴‍♂️"}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className={`h-2 rounded-full transition-all duration-500 ${
                    currentStep >= 3 ? 'bg-[#f43f5e] animate-pulse shadow-sm' : 'bg-[#e1e2ef]'
                  }`} />
                  <span className={`${currentStep >= 3 ? 'text-[#f43f5e] font-extrabold' : 'text-[#5a5d73]'} flex items-center justify-center gap-1`}>
                    Delivered {currentStep >= 3 && "✨"}
                  </span>
                </div>

              </div>

              {/* Dispatch rider information widget */}
              <div className="bg-[#f2f3ff] rounded-xl p-4 border border-[#e1e2ef]/55 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-orange-100 text-[#f97316] rounded-full flex items-center justify-center font-bold text-lg border border-orange-200">
                    M
                  </div>
                  <div>
                    <span className="text-[10px] text-[#5a5d73] font-bold uppercase tracking-wider block">Courier Representative</span>
                    <h4 className="text-xs font-black text-[#191b25]">{order.courierName}</h4>
                    <p className="text-[10px] text-[#5a5d73]">Certified Bio-Packaging Agent</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    className="p-2.5 bg-white hover:bg-[#e1e2ef] text-[#191b25] hover:text-[#f97316] duration-200 rounded-full border border-[#e1e2ef]/80 shadow-sm cursor-pointer flex items-center gap-1.5"
                    id="open-dispatcher-chat-btn"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-xs font-extrabold hidden sm:inline">Message</span>
                  </button>
                </div>
              </div>

              {/* Dynamic simulated chat display inside wrapper */}
              <AnimatePresence>
                {isChatOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-[#e1e2ef]/60 pt-4"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-black text-[#191b25] uppercase tracking-wider">Direct Intercom with {order.courierName}</span>
                      <button 
                        onClick={() => setIsChatOpen(false)}
                        className="text-gray-400 hover:text-gray-600 text-xs font-bold"
                      >
                        Close
                      </button>
                    </div>

                    <div className="bg-[#f2f3ff]/40 border border-[#e1e2ef]/60 rounded-xl p-4 space-y-3 max-h-[170px] overflow-y-auto" id="intercom-chat-log">
                      {chatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                          <div className={`p-3 max-w-[85%] rounded-2xl text-xs font-semibold ${
                            msg.sender === 'user' 
                              ? 'bg-[#f97316] text-white rounded-tr-none' 
                              : 'bg-white text-[#191b25] border border-[#e1e2ef]/70 rounded-tl-none'
                          }`}>
                            <p>{msg.text}</p>
                          </div>
                          <span className="text-[9px] text-[#5a5d73] mt-1 font-bold px-1.5">{msg.time}</span>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSendChat} className="mt-3 flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Type instructions (e.g., 'Don't ring the bell')"
                        value={userInputMessage}
                        onChange={(e) => setUserInputMessage(e.target.value)}
                        className="flex-grow bg-white text-xs font-bold px-4 py-3 border border-[#e1e2ef] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f97316] focus:border-[#f97316]"
                      />
                      <button 
                        type="submit"
                        className="bg-[#f97316] hover:bg-[#ea580c] text-white p-3 rounded-xl transition duration-200 cursor-pointer flex items-center justify-center shadow"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Deluxe interactive rating & review system */}
            <div className="bg-white border border-[#e1e2ef]/85 rounded-2xl p-6 shadow-md space-y-4 text-left">
              <div className="flex items-center gap-1.5 pb-2 border-b border-[#e1e2ef]/60">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <h3 className="text-sm font-black text-[#191b25] uppercase tracking-tight">Help refine our algorithms</h3>
              </div>

              {!reviewSubmitted ? (
                <form onSubmit={submitReview} className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#191b25]">Rate your Biological Dining Experience:</p>
                    <div className="flex items-center gap-2 pt-1">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <button
                          key={starIdx}
                          type="button"
                          onClick={() => setRating(starIdx)}
                          onMouseEnter={() => setHoveredRating(starIdx)}
                          onMouseLeave={() => setHoveredRating(0)}
                          className="p-1 focus:outline-none transform hover:scale-110 transition duration-150 cursor-pointer"
                        >
                          <Star 
                            className={`w-7 h-7 ${
                              starIdx <= (hoveredRating || rating) 
                                ? 'text-amber-500 fill-amber-500' 
                                : 'text-gray-200'
                            }`} 
                          />
                        </button>
                      ))}
                      {rating > 0 && (
                        <span className="text-xs font-black text-amber-600 uppercase ml-2">
                          {rating === 5 ? "Sensational! ⭐" : rating === 4 ? "Very Good! ⭐" : rating === 3 ? "Decent" : "Needs Improvement"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Feedback Tags options */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[11px] font-black uppercase text-[#5a5d73]">Select positive highlights:</p>
                    <div className="flex flex-wrap gap-2">
                      {feedbackTagsOptions.map((tag) => {
                        const isSelected = selectedTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleFeedbackTag(tag)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition duration-150 cursor-pointer ${
                              isSelected 
                                ? 'bg-orange-50 text-[#f97316] border-[#f97316]' 
                                : 'bg-[#f2f3ff] text-[#5a5d73] border-[#e1e2ef]/85 hover:border-gray-300'
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Suggestion Textbox */}
                  <div className="space-y-1">
                    <p className="text-[11px] font-black uppercase text-[#5a5d73]">Comments or special Chef compliments:</p>
                    <textarea 
                      placeholder="Share your thoughts about your biological meal compliance, packaging, or speed..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full bg-white text-xs font-semibold p-3 border border-[#e1e2ef] rounded-xl focus:outline-none focus:ring-1 focus:ring-[#f97316] focus:border-[#f97316] h-20"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={rating === 0}
                    className={`w-full py-3.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      rating > 0 
                        ? 'bg-[#f97316] hover:bg-[#ea580c] text-white shadow-md' 
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Submit Complimentary Feedback
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-2.5"
                >
                  <span className="text-2xl">🎉</span>
                  <h4 className="text-sm font-black text-emerald-800">Review Lodged Successfully!</h4>
                  <p className="text-xs text-emerald-700 max-w-md mx-auto">
                    We appreciate your thoughts! These metrics are fed directly into the FoodFlowAI michelin-grade kitchen optimizer.
                  </p>
                  <button 
                    onClick={() => setReviewSubmitted(false)}
                    className="text-[11px] font-black uppercase text-[#f97316] underline hover:text-[#ea580c] cursor-pointer block pt-1 mx-auto"
                  >
                    Write another response
                  </button>
                </motion.div>
              )}
            </div>

          </div>

          {/* Right Smaller Panel: Delivery destination details & Receipt Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Delivery address display card */}
            <div className="bg-white border border-[#e1e2ef]/85 rounded-2xl p-5 shadow-md text-left space-y-3">
              <div className="flex items-center gap-1.5 border-b border-[#e1e2ef]/55 pb-2.5">
                <MapPin className="w-4 h-4 text-[#f97316]" />
                <h4 className="text-xs font-black uppercase tracking-wider text-[#191b25]">Destination Details</h4>
              </div>
              <div>
  <span className="bg-[#ffdbd0] text-[#f97316] text-[9px] px-2.5 py-0.5 rounded-full font-black tracking-widest uppercase inline-block mb-1.5">
    Secure Zone
  </span>

  <p className="text-xs font-bold text-[#191b25]">
    {order.fullName}
  </p>

  <p className="text-xs font-semibold text-gray-600 mt-1">
    📞 {order.phone}
  </p>

  <p className="text-xs font-bold text-[#191b25] mt-2 whitespace-pre-line">
    {order.address}
  </p>

  <p className="text-[10px] text-[#5a5d73] font-semibold mt-1">
    Instructions: Courier instructions declared are securely stored inside dispatcher terminal database.
  </p>
</div>
</div>
            {/* Expandable/Collapse Reciept summary breakdown */}
            <div className="bg-white border border-[#e1e2ef]/85 rounded-2xl p-5 shadow-md text-left space-y-4">
              <button 
                onClick={() => setIsReceiptOpen(!isReceiptOpen)}
                className="w-full flex justify-between items-center border-b border-[#e1e2ef]/55 pb-2.5 cursor-pointer"
              >
          
                <div className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#f97316]" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#191b25]">Receipt Summary</h4>
                </div>
                {isReceiptOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
              </button>

              <AnimatePresence initial={false}>
                {isReceiptOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden space-y-4"
                  >
                    <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2">
                      {(order.items || []).map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center gap-4">
                          <div className="flex items-center gap-2.5">
                            {item.image && (
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-10 h-10 rounded-lg object-cover bg-neutral-100 shrink-0" 
                                referrerPolicy="no-referrer"
                              />
                            )}
                            <div>
                              <h5 className="text-xs font-black text-[#191b25] line-clamp-1">{item.name}</h5>
                              <span className="text-[10px] text-[#5a5d73] font-bold">Qty: {item.qty || item.quantity || 1} • ${item.price.toFixed(2)}</span>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold font-mono text-[#191b25]">
                            ${((item.qty || item.quantity || 1) * item.price).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[#e1e2ef]/60 pt-3 space-y-2 text-xs font-bold text-[#5a5d73]">
                     <div className="flex justify-between">
  <span>Cuisine Subtotal</span>
  <span className="text-[#191b25] font-mono">
    ${Number(order.subtotal || 0).toFixed(2)}
  </span>
</div>

<div className="flex justify-between">
  <span>Eco-Friendly Shipping</span>
  <span className="text-[#191b25] font-mono">
    ${Number(order.deliveryFee || 0).toFixed(2)}
  </span>
</div>

<div className="flex justify-between">
  <span>Taxes & Compliance Levy</span>
  <span className="text-[#191b25] font-mono">
    ${Number(order.tax || 0).toFixed(2)}
  </span>
</div>

{order.discount > 0 && (
  <div className="flex justify-between text-[#f43f5e] font-black">
    <span>Discount</span>
    <span className="font-mono">
      -${Number(order.discount || 0).toFixed(2)}
    </span>
  </div>
)}

<div className="flex justify-between items-center pt-3 border-t border-[#e1e2ef] text-[#191b25] text-base font-black">
  <span>Amount Paid</span>
  <span className="text-[#f97316] text-lg font-mono">
    ${Number(order.total || 0).toFixed(2)}
  </span>
</div>
</div>

                    <div className="pt-2 flex justify-between gap-2.5">
                      <button 
                        onClick={() => setShowInvoiceModal(true)}
                        className="flex-1 py-2.5 bg-[#f2f3ff] hover:bg-[#e1e2ef]/80 duration-150 text-[10px] font-black text-[#5a5d73] uppercase tracking-wider rounded-xl border border-[#e1e2ef] cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Printer className="w-3.5 h-3.5 text-gray-500" />
                        Invoice PDF
                      </button>

                      <button 
                        onClick={handleShare}
                        className="flex-1 py-2.5 bg-[#f2f3ff] hover:bg-[#e1e2ef]/80 duration-150 text-[10px] font-black text-[#5a5d73] uppercase tracking-wider rounded-xl border border-[#e1e2ef] cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Share2 className="w-3.5 h-3.5 text-gray-500" />
                        {isShared ? "Synced! ✓" : "Share Live"}
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick help & secure seal disclaimer */}
            <div className="bg-white border border-[#e1e2ef]/85 rounded-2xl p-5 shadow-sm space-y-2 text-left">
              <p className="text-[10px] text-[#5a5d73] font-bold leading-relaxed">
                Authorized digital signature. Guaranteed non-transferable. Valid only inside the FoodFlowAI Gastronomy Network frameworks. Payments secured on verified cryptographic layers.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
  type="button"
  onClick={() => navigate("/")}
  className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white py-4 rounded-xl text-xs font-black shadow-md hover:shadow-lg transition duration-200 cursor-pointer flex items-center justify-center gap-2"
  id="return-diner-lounge-btn"
>
  <Utensils className="w-4 h-4 text-white" />
  <span>Return to Diner Lounge</span>
</button>
            </div>

          </div>

        </div>

      </main>

      {/* High fidelity dynamic invoice popup modal */}
      <AnimatePresence>
        {showInvoiceModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-md w-full bg-white border border-[#e1e2ef] rounded-2xl p-6 shadow-2xl space-y-6 relative text-left text-xs font-semibold"
            >
              <button 
                onClick={() => setShowInvoiceModal(false)}
                className="absolute top-4 right-4 p-2.5 rounded-full hover:bg-gray-100 text-[#5a5d73] cursor-pointer"
                aria-label="Close invoice"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="text-center space-y-2 border-b border-[#e1e2ef] pb-4">
                <span className="text-lg font-black text-[#f97316] tracking-tight">FoodFlowAI</span>
                <p className="text-[10px] text-[#5a5d73] font-bold uppercase tracking-wider">Michelin-grade Bill Statement</p>
                <p className="text-[9px] text-gray-400 font-mono">ID: {order.orderId} • {new Date().toLocaleDateString()}</p>
              </div>

           <div className="space-y-3">
  <span className="text-[10px] text-[#5a5d73] font-extrabold uppercase block tracking-wider">
    Cuisine Details
  </span>

  <div className="space-y-2">
    {(order.items || []).map((it, idx) => (
      <div key={idx} className="flex justify-between text-[#191b25]">
        <span>
          {it.name} (x{it.qty || it.quantity || 1})
        </span>

        <span className="font-mono">
  ${(
    (it.qty || it.quantity || 1) *
    Number(it.price || 0)
  ).toFixed(2)}
</span>
      </div>
    ))}
  </div>
</div>

              <div className="border-t border-dashed border-[#e1e2ef] pt-3 space-y-2 text-[#5a5d73]">
             <div className="flex justify-between">
  <span>Subtotal</span>
  <span className="font-mono text-[#191b25]">
    ${Number(order.subtotal || 0).toFixed(2)}
  </span>
</div>

<div className="flex justify-between">
  <span>Freight Eco-Delivery</span>
  <span className="font-mono text-[#191b25]">
    ${Number(order.deliveryFee || 0).toFixed(2)}
  </span>
</div>

<div className="flex justify-between">
  <span>State compliance tax</span>
  <span className="font-mono text-[#191b25]">
    ${Number(order.tax || 0).toFixed(2)}
  </span>
</div>

{Number(order.discount || 0) > 0 && (
    <div className="flex justify-between text-[#f43f5e] font-bold">
      <span>Promo Coupon applied</span>
      <span className="font-mono">
        -${Number(order.discount || 0).toFixed(2)}
      </span>
    </div>
)}
                <div className="flex justify-between text-base font-black text-[#191b25] border-t border-[#e1e2ef] pt-3">
                  <span>Grand Total Paid</span>
<span className="text-[#f97316] text-lg font-mono">
  {`$${Number(order.total || 0).toFixed(2)}`}
</span>
                </div>
              </div>

              <div className="bg-[#f2f3ff] rounded-xl p-3 text-center border border-[#e1e2ef]/55 text-[10px] text-[#5a5d73]">
                <p className="font-bold">Payment Verified via {order.paymentMethod}</p>
                <p className="text-[9px] text-gray-400 mt-1 font-mono">Auth Token: MD5-389A-0294-F8E5</p>
              </div>

              <button 
                onClick={() => {
                  window.print();
                }}
                className="w-full bg-[#f97316] hover:bg-[#ea580c] text-white py-3 rounded-xl text-xs font-black shadow-md transition duration-150 cursor-pointer text-center block"
              >
                Print Hardcopy Receipt
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
