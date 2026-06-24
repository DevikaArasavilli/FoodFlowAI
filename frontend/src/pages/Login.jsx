import React, { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await API.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", response.data.token);

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    alert(response.data.message);

    if (response.data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Login Failed"
    );
  }
};
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans"
      style={{
        background:
          "radial-gradient(circle at 50% 30%, #FCF8F5 0%, #FAF0E6 45%, #C2C8D6 100%)",
      }}
    >
      {/* Background Effects */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-orange-400/10 blur-[100px] -top-20 -left-20 pointer-events-none"></div>

      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-300/10 blur-[100px] -bottom-20 -right-20 pointer-events-none"></div>

      <div className="w-full max-w-[460px] flex flex-col items-center relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-[52px] font-black tracking-tight text-[#a83300] leading-none mb-3">
            FoodFlow AI
          </h1>

          <p className="text-[#6e6B7b] text-base font-medium tracking-wide">
            Manage your appetite
          </p>
        </div>

        {/* Card */}
        <div className="w-full bg-white rounded-[32px] p-8 md:p-10 shadow-[0_16px_48px_rgba(30,22,15,0.06)] border border-white/80">
          <h2 className="text-[30px] font-bold text-[#1a1c24] tracking-tight mb-8">
            Welcome Back
          </h2>

        <form
  onSubmit={handleLogin}
>
            {/* Email */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#5c4a43] tracking-widest uppercase">
                Email Address
              </label>

              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a38074]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>

               <input
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="you@example.com"
  className="w-full bg-[#fdfcff] text-[#1a1c24] text-sm font-medium rounded-2xl pl-12 pr-4 py-4 border border-[#e8c9c0] focus:outline-none focus:ring-2 focus:ring-[#a83300]/25 transition-all placeholder-[#a38074]/40"
  required
/>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#5c4a43] tracking-widest uppercase">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs font-bold text-[#a83300] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a38074]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>

             <input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="••••••••"
  className="w-full bg-[#fdfcff] text-[#1a1c24] text-sm font-medium rounded-2xl pl-12 pr-4 py-4 border border-[#e8c9c0] focus:outline-none focus:ring-2 focus:ring-[#a83300]/25 transition-all placeholder-[#a38074]/40"
  required
/>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-4 bg-[#a83300] hover:bg-[#922c00] text-white font-bold rounded-2xl text-sm transition-all shadow-[0_6px_20px_rgba(168,51,0,0.2)]"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-7 flex items-center">
            <div className="flex-grow border-t border-[#e8c9c0]/45"></div>

            <span className="mx-4 text-xs font-medium text-[#7c7f93]">
              Or continue with
            </span>

            <div className="flex-grow border-t border-[#e8c9c0]/45"></div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
           <button
  type="button"
  className="px-4 py-3.5 rounded-2xl border border-[#e8c9c0] flex items-center justify-center gap-2 bg-[#fdfcff] hover:bg-[#FAF6F3] transition-all text-xs font-bold text-[#1a1c24]"
>
  <img
    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
    alt="Google"
    className="w-5 h-5"
  />
  Google
</button>
<button
  type="button"
  className="px-4 py-3.5 rounded-2xl border border-[#e8c9c0] flex items-center justify-center gap-2 bg-[#fdfcff] hover:bg-[#FAF6F3] transition-all text-xs font-bold text-[#1a1c24]"
>
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.162 6.839 9.485.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.604-3.369-1.34-3.369-1.34-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.528 2.341 1.087 2.91.831.092-.645.35-1.086.636-1.336-2.22-.253-4.555-1.109-4.555-4.941 0-1.091.39-1.983 1.029-2.682-.103-.253-.446-1.269.098-2.645 0 0 .84-.269 2.75 1.024A9.56 9.56 0 0112 6.843c.85.004 1.705.115 2.504.337 1.909-1.293 2.747-1.024 2.747-1.024.546 1.376.203 2.392.1 2.645.64.699 1.028 1.591 1.028 2.682 0 3.84-2.339 4.685-4.566 4.933.359.309.678.918.678 1.851 0 1.335-.012 2.414-.012 2.742 0 .266.18.578.688.48C19.137 20.16 22 16.417 22 12c0-5.523-4.477-10-10-10z"/>
  </svg>
  GitHub
</button>
          </div>

          {/* Register */}
         <div className="mt-8 text-center text-xs text-[#52556a]/85 font-medium">
  Don't have an account?{" "}

  <Link
    to="/register"
    className="font-bold text-[#a83300] hover:underline"
  >
    Create an Account
  </Link>

</div>
        </div>
      </div>
    </div>
  );
}