
import { useState } from "react";
import hotels from "../data/hotels";
import HotelCard from "./HotelCard";

function HotelSection({ searchCriteria }) {
  const [sortBy, setSortBy] = useState("recommended");
  const [minRating, setMinRating] = useState("0");

  // Step 1: Filter hotels by destination
  const filteredHotels = hotels.filter((hotel) => {
    const matchesDestination =
      hotel.city
        .toLowerCase()
        .includes(searchCriteria.destination.toLowerCase()) ||
      hotel.name
        .toLowerCase()
        .includes(searchCriteria.destination.toLowerCase());

    const matchesRating = hotel.rating >= Number(minRating);

    return matchesDestination && matchesRating;
  });

  // Step 2: Sort filtered hotels
  const sortedHotels = [...filteredHotels].sort((a, b) => {
    if (sortBy === "price-low") {
      return a.price - b.price;
    }

    if (sortBy === "price-high") {
      return b.price - a.price;
    }

    if (sortBy === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">

      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">
          {searchCriteria.destination
            ? `Hotels in ${searchCriteria.destination}`
            : "Popular Hotels"}
        </h2>

        <p className="text-slate-500 mt-2">
          {sortedHotels.length} hotels found
        </p>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between mb-8">

        {/* Rating Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Filter by Rating
          </label>

          <select
            value={minRating}
            onChange={(event) => setMinRating(event.target.value)}
            className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
          >
            <option value="0">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.8">4.8+ Stars</option>
          </select>
        </div>

        {/* Sorting */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Sort Hotels
          </label>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {sortedHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl">
          <h3 className="text-xl font-semibold text-slate-800">
            No hotels found
          </h3>

          <p className="text-slate-500 mt-2">
            Try changing your destination or rating filter.
          </p>
        </div>
      )}

    </section>
  );
}

export default HotelSection;
