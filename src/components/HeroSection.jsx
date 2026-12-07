
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Sparkles,
} from "lucide-react";

import heroImage from "../assets/hero.png";

function HeroSection({ onSearch }) {
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchData.destination.trim()) {
      setError("Please enter a destination.");
      return;
    }

    if (searchData.checkIn && searchData.checkOut) {
      if (searchData.checkOut <= searchData.checkIn) {
        setError("Check-out date must be after check-in date.");
        return;
      }
    }

    onSearch(searchData);
    setError("");
    navigate("/#hotels");
  };

  const inputClass =
    "w-full bg-transparent text-[#263B37] text-sm outline-none placeholder:text-gray-400";

  return (
    <section
      className="relative min-h-[570px] flex items-center overflow-hidden bg-[#142D2B]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(10, 31, 29, 0.88), rgba(10, 31, 29, 0.48)), url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#142D2B]/40 to-transparent" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-20">

        {/* Hero Content */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-[#D6B77A] font-semibold uppercase tracking-[0.2em] text-xs mb-5">
            <Sparkles size={16} />
            Welcome to StayEase
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight">
            Find Your
            <br />
            Perfect <span className="text-[#D6B77A]">Stay.</span>
          </h1>

          <p className="text-white/80 text-lg mt-6 max-w-xl leading-relaxed">
            Discover exceptional hotels, explore beautiful destinations
            and create unforgettable travel experiences.
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl p-6 md:p-7 max-w-6xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">

            {/* Destination */}
            <div className="md:col-span-2">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D2B] mb-3">
                <MapPin size={16} className="text-[#C69B62]" />
                Destination
              </label>

              <input
                type="text"
                name="destination"
                value={searchData.destination}
                onChange={handleChange}
                placeholder="Where are you going?"
                className={inputClass}
              />
            </div>

            {/* Check-in */}
            <div className="border-l border-gray-200 pl-5">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D2B] mb-3">
                <CalendarDays size={16} className="text-[#C69B62]" />
                Check-in
              </label>

              <input
                type="date"
                name="checkIn"
                min={today}
                value={searchData.checkIn}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Check-out */}
            <div className="border-l border-gray-200 pl-5">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D2B] mb-3">
                <CalendarDays size={16} className="text-[#C69B62]" />
                Check-out
              </label>

              <input
                type="date"
                name="checkOut"
                min={searchData.checkIn || today}
                value={searchData.checkOut}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            {/* Guests */}
            <div className="border-l border-gray-200 pl-5">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142D2B] mb-3">
                <Users size={16} className="text-[#C69B62]" />
                Guests
              </label>

              <select
                name="guests"
                value={searchData.guests}
                onChange={handleChange}
                className={`${inputClass} bg-white`}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>

          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-600 text-sm mt-5 font-medium">
              {error}
            </p>
          )}

          {/* Search Button */}
          <div className="mt-7 flex justify-end">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-[#C69B62] hover:bg-[#AD824D] text-[#142D2B] font-bold px-9 py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <Search size={19} />
              Search Hotels
            </button>
          </div>

        </form>

      </div>
    </section>
  );
}

export default HeroSection;
