
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
} from "lucide-react";

function HeroSection({ onSearch }) {
  const navigate = useNavigate();

  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value,
    });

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

    // Navigate to hotel listing section
    navigate("/#hotels");
  };

  return (
    <section className="relative bg-gradient-to-r from-blue-700 to-indigo-800 text-white">

      <div className="max-w-7xl mx-auto px-6 py-24">

        {/* Hero Content */}
        <div className="max-w-3xl">
          <p className="text-blue-200 font-semibold uppercase tracking-wider text-sm">
            Welcome to StayEase
          </p>

          <h1 className="text-5xl font-bold leading-tight mt-4">
            Find Your Perfect Stay
          </h1>

          <p className="text-blue-100 text-lg mt-5">
            Discover amazing hotels, compare prices and book
            your perfect stay with ease.
          </p>
        </div>

        {/* Hotel Search Form */}
        <form
          onSubmit={handleSearch}
          className="bg-white text-slate-800 rounded-2xl shadow-xl p-6 mt-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

            {/* Destination */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold mb-2">
                Destination
              </label>

              <div className="relative">
                <MapPin
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600"
                />

                <input
                  type="text"
                  name="destination"
                  value={searchData.destination}
                  onChange={handleChange}
                  placeholder="Where do you want to go?"
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Check-in */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Check-in
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600"
                />

                <input
                  type="date"
                  name="checkIn"
                  min={new Date().toISOString().split("T")[0]}
                  value={searchData.checkIn}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-2 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Check-out */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Check-out
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600"
                />

                <input
                  type="date"
                  name="checkOut"
                  min={searchData.checkIn || new Date().toISOString().split("T")[0]}
                  value={searchData.checkOut}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-2 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Guests
              </label>

              <div className="relative">
                <Users
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600"
                />

                <select
                  name="guests"
                  value={searchData.guests}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-2 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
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

          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-600 text-sm mt-4">
              {error}
            </p>
          )}

          {/* Search Button */}
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition shadow-md"
            >
              <Search size={20} />
              Search Hotels
            </button>
          </div>

        </form>

      </div>
    </section>
  );
}

export default HeroSection;
