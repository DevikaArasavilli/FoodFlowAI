import React, { useState } from 'react';
import { Mail, ArrowLeft, ArrowRight, Check, AlertCircle } from 'lucide-react';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    // Simulate reset link generation
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMsg('Reset password link has been sent to your email address!');
    }, 1500);
  };

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 md:p-12 antialiased text-[#191b25] bg-cover bg-center bg-no-repeat font-sans"
      style={{
        backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCeuKVd_P0UEm3gRevMowSKFCOMjap8aCb72M3Gsp3J4Zgs2BeEziWG3HpI4ZUh8Jz-VW0HeQWSpVyorA6O07ZUXjiB3radcA0jhPNI7oxcS2INjIQZ17D-T0gq5wY4iAOaRsfZtpDwLlLdASIEBYZrzKu4FoGBU0me7GtLg00KwcuLwCzYPAXJt62MXRm3iUE43NWbaNB7IFrN_poA0KbYCqVyuIckjPTnrXYjULp4Ds82xZNx5iujAoxPresh52bI8nj099o-x6Hi')`,
      }}
      id="forgot-password-viewport"
    >
      {/* Dark overlay to ensure contrast */}
      <div className="absolute inset-0 bg-neutral-900/10 pointer-events-none" />

      {/* Glass Card */}
      <div 
        className="w-full max-w-md rounded-2xl p-8 relative overflow-hidden backdrop-blur-md bg-white/85 border border-white/40 shadow-[0_10px_40px_rgba(0,0,0,0.08)] z-10"
        id="forgot-password-card"
      >
        {/* Decorative Glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#ffdbd0] rounded-full blur-3xl opacity-50 pointer-events-none" />

        {/* Header */}
        <div className="text-center mb-8">
           <h1 className="text-3xl md:text-[32px] font-extrabold text-[#a83300] tracking-tight mb-2">
            FoodFlow AI
          </h1>
          <h2 className="text-xl font-bold text-[#191b25] mb-2">
            Forgot Password
          </h2>
          <p className="text-sm text-secondary font-medium">
            Enter your email to receive a reset link.
          </p>
        </div>

        {/* Status Alerts */}
        {errorMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-50 text-red-700 text-xs font-semibold flex items-center gap-2 border border-red-100/80 animate-fadeIn">
            <AlertCircle className="w-4.5 h-4.5 shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-2 border border-emerald-100/80 animate-fadeIn">
            <Check className="w-4.5 h-4.5 shrink-0 text-emerald-500" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2 text-left">
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="email-input">
              Email address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-secondary" />
              </div>
              <input 
                className="block w-full pl-11 pr-4 py-3.5 border border-outline-variant/80 rounded-xl bg-white/80 text-sm font-medium text-on-surface focus:ring-2 focus:ring-primary focus:border-primary transition-colors placeholder-[#5c4037]/40 focus:outline-none" 
                id="email-input" 
                name="email" 
                type="email"
                placeholder="name@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            className={`w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl text-sm font-bold text-on-primary bg-primary hover:bg-[#922c00] active:scale-[0.99] transition-all duration-200 shadow-sm cursor-pointer ${
              isLoading ? 'opacity-85 cursor-not-allowed' : ''
            }`} 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Send Reset Link</span>
                <ArrowRight className="w-4.5 h-4.5 ml-2" />
              </>
            )}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 text-center">
          <a 
            className="inline-flex items-center text-xs font-bold text-secondary hover:text-primary transition-colors duration-200 cursor-pointer gap-1"
            href="#login"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to login</span>
          </a>
        </div>
      </div>
    </div>
  );
}
