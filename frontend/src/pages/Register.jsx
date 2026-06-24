import { Link, useNavigate } from "react-router-dom";
import React, { useState } from 'react';
import API from "../services/api";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight 
} from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
 
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!agreeTerms) {
    alert(
      "Please agree to the Terms & Conditions and Privacy Policy to continue."
    );
    return;
  }

  try {
    const response = await API.post("/auth/register", {
      fullName,
      email,
      phone,
      password,
    });

    alert(response.data.message);

    navigate("/login");
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Registration Failed"
    );
  }
};

  const handleOAuthRegister = (provider) => {
    alert(`Signing up dynamically via ${provider}!`);
  };

  return (
<div
  className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden font-sans"
  style={{
    background:
      'radial-gradient(circle at 50% 30%, #FCF8F5 0%, #FAF0E6 45%, #C2C8D6 100%)',
  }}
  id="register-viewport"
>
      {/* Decorative Orbs */}
     <div className="absolute w-[500px] h-[500px] rounded-full bg-[#a83300]/10 blur-[100px] -top-20 -left-20 pointer-events-none" />

<div className="absolute w-[500px] h-[500px] rounded-full bg-blue-300/10 blur-[100px] -bottom-20 -right-20 pointer-events-none" />
      {/* Main Registration Container */}
      <main className="w-full max-w-md mx-auto relative z-10" id="register-card-wrapper">
        {/* Registration Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-[0_10px_30px_rgba(40,44,63,0.08)] border border-white/20 relative overflow-hidden">
          {/* Decorative Header Accent */}
          <div className="absolute top-0 left-0 w-full h-1 bg-[#a83300]"></div>
          
          {/* Header Section */}
          <div className="text-center mb-8">
           <h1 className="text-3xl md:text-[32px] font-extrabold text-[#a83300] tracking-tight mb-2">
  FoodFlowAI
</h1>
        <p className="text-sm text-gray-600 font-medium">
  Create your account to start ordering
</p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Field */}
            <div className="space-y-2 text-left">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="fullName">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-fixed-dim">
                  <User className="w-5 h-5 text-secondary" />
                </span>
                <input 
                  className="w-full bg-surface-bright border border-outline-variant rounded-lg py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-colors text-sm font-medium placeholder:text-neutral-400 text-on-surface" 
                  id="fullName" 
                  name="fullName" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe" 
                  type="text"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2 text-left">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-fixed-dim">
                  <Mail className="w-5 h-5 text-secondary" />
                </span>
                <input 
                  className="w-full bg-surface-bright border border-outline-variant rounded-lg py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-colors text-sm font-medium placeholder:text-neutral-400 text-on-surface" 
                  id="email" 
                  name="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com" 
                  type="email"
                  required
                />
              </div>
            </div>

            {/* Phone Number Field */}
            <div className="space-y-2 text-left">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="phone">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-fixed-dim">
                  <Phone className="w-5 h-5 text-secondary" />
                </span>
                <input 
                  className="w-full bg-surface-bright border border-outline-variant rounded-lg py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-colors text-sm font-medium placeholder:text-neutral-400 text-on-surface" 
                  id="phone" 
                  name="phone" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000" 
                  type="tel"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2 text-left">
              <label className="block text-sm font-semibold text-on-surface" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-fixed-dim">
                  <Lock className="w-5 h-5 text-secondary" />
                </span>
                <input 
                  className="w-full bg-surface-bright border border-outline-variant rounded-lg py-3 pl-11 pr-11 focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-colors text-sm font-medium placeholder:text-neutral-400 text-on-surface" 
                  id="password" 
                  name="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  type={showPassword ? "text" : "password"}
                  required
                />
                <button 
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-primary transition-colors cursor-pointer" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Terms & Conditions Checkbox */}
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input 
                  className="h-4 w-4 text-primary bg-surface-bright border-outline-variant rounded focus:ring-primary focus:ring-2 cursor-pointer" 
                  id="terms" 
                  name="terms" 
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
              </div>
              <div className="ml-3 text-sm">
                <label className="text-sm font-medium text-secondary hover:text-on-surface cursor-pointer select-none" htmlFor="terms">
                  I agree to the <a className="text-primary hover:underline font-bold" href="#terms">Terms & Conditions</a> and <a className="text-primary hover:underline font-bold" href="#privacy">Privacy Policy</a>.
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              className="w-full bg-[#a83300] hover:bg-[#922c00] active:scale-[0.99] text-white font-bold py-3.5 px-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 flex justify-center items-center gap-2 group cursor-pointer" 
              type="submit"
            >
              <span>Sign Up</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8 mb-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-outline-variant/60"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-secondary font-bold rounded-full border border-outline-variant/30 text-[11px] uppercase tracking-wider">
                Or register with
              </span>
            </div>
          </div>

          {/* Social Login Buttons */}
         <div className="grid grid-cols-2 gap-4">
  
  {/* Google */}
  <button
    className="flex items-center justify-center gap-2 w-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 font-bold text-xs py-3 px-4 rounded-lg transition-colors"
    type="button"
    onClick={() => handleOAuthRegister("Google")}
  >
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12S17.4 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15 18.9 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34 6.1 29.3 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.1 26.8 36 24 36c-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.7 39.6 16.3 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3-3.3 5.3-6.2 6.7l6.3 5.3C39.6 36.3 44 30.8 44 24c0-1.3-.1-2.4-.4-3.5z"/>
    </svg>

    Google
  </button>

  {/* GitHub */}
  <button
    className="flex items-center justify-center gap-2 w-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 font-bold text-xs py-3 px-4 rounded-lg transition-colors"
    type="button"
    onClick={() => handleOAuthRegister("GitHub")}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38
      0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
      -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87
      2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95
      0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12
      0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04
      2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15
      0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48
      0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8
      c0-4.42-3.58-8-8-8z"/>
    </svg>

    GitHub
  </button>

</div>

          {/* Login Link */}
         {/* Login Link */}
<p className="mt-8 text-center text-xs text-secondary font-medium">
  Already have an account?{" "}
  <Link
    to="/login"
    className="font-bold text-[#a83300] hover:underline transition-colors"
  >
    Log in here
  </Link>
</p>
          
        </div>
      </main>
    </div>
  );
}
