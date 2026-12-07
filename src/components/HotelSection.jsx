
import { useState } from "react";
import { Star, SlidersHorizontal, ArrowUpDown, Hotel } from "lucide-react";
import hotels from "../data/hotels";
import HotelCard from "./HotelCard";

function HotelSection({ searchCriteria }) {
  const [sortBy, setSortBy] = useState("recommended");
  const [minRating, setMinRating] = useState("0");

  // Filter hotels
  const filteredHotels = hotels.filter((hotel) => {
    const destination = searchCriteria.destination.toLowerCase();

    const matchesDestination =
      hotel.city.toLowerCase().includes(destination) ||
      hotel.name.toLowerCase().includes(destination);

    const matchesRating = hotel.rating >= Number(minRating);

    return matchesDestination && matchesRating;
  });

  // Sort hotels
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <section
      id="hotels"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">

        <div>
          <div className="flex items-center gap-2 text-[#C69B62] uppercase tracking-[0.18em] text-xs font-bold mb-3">
            <span className="w-8 h-[2px] bg-[#C69B62]" />
            Explore Our Collection
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[#142D2B]">
            {searchCriteria.destination
              ? `Stays in ${searchCriteria.destination}`
              : "Discover Exceptional Stays"}
          </h2>

          <p className="text-[#89938F] mt-3 max-w-xl">
            Explore carefully selected hotels and find the perfect place
            for your next memorable getaway.
          </p>
        </div>

        {/* Hotel Count */}
        <div className="flex items-center gap-3 bg-white border border-[#E8E6DF] rounded-xl px-5 py-3 shadow-sm">
          <Hotel size={20} className="text-[#C69B62]" />

          <div>
            <p className="text-lg font-bold text-[#142D2B]">
              {sortedHotels.length}
            </p>
            <p className="text-xs text-[#89938F]">
              Hotels available
            </p>
          </div>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-9 p-5 bg-white border border-[#E8E6DF] rounded-2xl">

        {/* Rating Filter */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#142D2B] mb-2">
            <SlidersHorizontal size={17} className="text-[#C69B62]" />
            Filter by Rating
          </label>

          <select
            value={minRating}
            onChange={(event) => setMinRating(event.target.value)}
            className="w-full sm:w-52 border border-[#E8E6DF] rounded-xl px-4 py-3 bg-[#F7F5F0] text-sm text-[#142D2B] outline-none focus:border-[#C69B62] transition"
          >
            <option value="0">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.8">4.8+ Stars</option>
          </select>
        </div>

        {/* Sorting */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-[#142D2B] mb-2">
            <ArrowUpDown size={17} className="text-[#C69B62]" />
            Sort Hotels
          </label>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full sm:w-56 border border-[#E8E6DF] rounded-xl px-4 py-3 bg-[#F7F5F0] text-sm text-[#142D2B] outline-none focus:border-[#C69B62] transition"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

      </div>

      {/* Hotel Cards */}
      {sortedHotels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-[#E8E6DF] rounded-2xl text-center py-20 px-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F7F5F0] flex items-center justify-center mb-5">
            <Hotel size={30} className="text-[#C69B62]" />
          </div>

          <h3 className="text-2xl font-bold text-[#142D2B]">
            No Hotels Found
          </h3>

          <p className="text-[#89938F] mt-3 max-w-md mx-auto">
            We couldn't find hotels matching your search.
            Try another destination or adjust your rating filter.
          </p>

          <button
            onClick={() => {
              setMinRating("0");
              setSortBy("recommended");
            }}
            className="mt-6 bg-[#142D2B] hover:bg-[#1E403C] text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            Clear Filters
          </button>
        </div>
      )}

    </section>
  );
}

export default HotelSection;
