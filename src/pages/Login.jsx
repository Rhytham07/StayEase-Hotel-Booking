
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Hotel,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [isSignup, setIsSignup] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isSignup) {
      if (!formData.name.trim()) {
        setError("Please enter your name");
        return;
      }

      if (!formData.email.trim() || !formData.password.trim()) {
        setError("Please fill all required fields");
        return;
      }

      const result = signup({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      if (result.success) {
        navigate("/");
      }

      return;
    }

    if (!formData.email.trim() || !formData.password.trim()) {
      setError("Please enter email and password");
      return;
    }

    const result = login(
      formData.email.trim(),
      formData.password
    );

    if (!result.success) {
      setError(result.error);
      return;
    }

    navigate("/");
  };

  return (
    <div className="min-h-[85vh] bg-[#F7F5F0] flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-[#142D2B]/10 border border-[#E8E6DF]">

        {/* Left Branding Section */}
        <div className="hidden md:flex flex-col justify-between bg-[#142D2B] p-12 relative overflow-hidden">

          <div className="absolute w-80 h-80 rounded-full border border-white/10 -top-24 -right-24" />
          <div className="absolute w-64 h-64 rounded-full border border-white/10 -bottom-20 -left-20" />

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-[#C69B62] p-2.5 rounded-xl">
                <Hotel size={25} className="text-[#142D2B]" />
              </div>

              <span className="text-2xl font-bold text-white">
                Stay<span className="text-[#D6B77A]">Ease</span>
              </span>
            </Link>
          </div>

          <div className="relative z-10 my-12">
            <Sparkles size={30} className="text-[#D6B77A] mb-6" />

            <h2 className="text-4xl font-bold text-white leading-tight">
              Every Journey
              <br />
              Deserves a
              <br />
              <span className="text-[#D6B77A]">
                Beautiful Stay.
              </span>
            </h2>

            <p className="text-white/60 mt-6 leading-relaxed max-w-sm">
              Discover exceptional places, create unforgettable
              memories and enjoy a seamless hotel booking experience.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 text-white/70 text-sm">
            <ShieldCheck size={19} className="text-[#D6B77A]" />
            Your next memorable stay starts here.
          </div>
        </div>

        {/* Right Form Section */}
        <div className="p-8 md:p-12 lg:p-14 flex flex-col justify-center">

          <div className="mb-9">

            <p className="text-[#C69B62] uppercase tracking-[3px] text-xs font-bold mb-3">
              {isSignup ? "Join StayEase" : "Welcome to StayEase"}
            </p>

            <h1 className="text-3xl font-bold text-[#1C2927]">
              {isSignup ? "Create Account" : "Welcome Back"}
            </h1>

            <p className="text-[#89938F] mt-3 text-sm leading-relaxed">
              {isSignup
                ? "Create your account and start exploring amazing stays."
                : "Login to access your bookings and continue your journey."}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3.5 rounded-xl mb-6 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            {isSignup && (
              <div>
                <label className="block text-sm font-semibold text-[#1C2927] mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89938F]"
                  />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full bg-[#F7F5F0] border border-[#E8E6DF] rounded-xl pl-12 pr-4 py-3.5 text-[#1C2927] placeholder:text-[#A0A8A4] outline-none focus:border-[#C69B62] focus:ring-2 focus:ring-[#C69B62]/15 transition"
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#1C2927] mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89938F]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-[#F7F5F0] border border-[#E8E6DF] rounded-xl pl-12 pr-4 py-3.5 text-[#1C2927] placeholder:text-[#A0A8A4] outline-none focus:border-[#C69B62] focus:ring-2 focus:ring-[#C69B62]/15 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#1C2927] mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89938F]"
                />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-[#F7F5F0] border border-[#E8E6DF] rounded-xl pl-12 pr-4 py-3.5 text-[#1C2927] placeholder:text-[#A0A8A4] outline-none focus:border-[#C69B62] focus:ring-2 focus:ring-[#C69B62]/15 transition"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#142D2B] hover:bg-[#1E403C] text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-[#142D2B]/15"
            >
              {isSignup ? "Create My Account" : "Login to StayEase"}
            </button>
          </form>

          {/* Login / Signup Toggle */}
          <p className="text-center text-sm text-[#89938F] mt-7">
            {isSignup
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup);
                setError("");
              }}
              className="text-[#142D2B] font-bold ml-2 hover:text-[#C69B62] transition-colors"
            >
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>

          {/* Back to Home */}
          <div className="text-center mt-7 pt-6 border-t border-[#E8E6DF]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-[#89938F] hover:text-[#142D2B] transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
