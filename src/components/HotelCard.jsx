
import { Link } from "react-router-dom";
import { MapPin, Star, ArrowUpRight } from "lucide-react";

function HotelCard({ hotel }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8E6DF] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Hotel Image */}
      <div className="relative overflow-hidden h-60">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-white px-3 py-2 rounded-lg shadow-md">
          <Star
            size={15}
            fill="#C69B62"
            className="text-[#C69B62]"
          />
          <span className="text-sm font-bold text-[#142D2B]">
            {hotel.rating}
          </span>
        </div>

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      </div>

      {/* Hotel Information */}
      <div className="p-5">

        {/* Hotel Name */}
        <h3 className="text-xl font-bold text-[#142D2B] group-hover:text-[#AD824D] transition-colors">
          {hotel.name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-2 text-[#89938F] mt-2">
          <MapPin size={16} className="text-[#C69B62]" />
          <span className="text-sm">{hotel.city}</span>
        </div>

        {/* Reviews */}
        <p className="text-sm text-[#89938F] mt-2">
          {hotel.reviews} guest reviews
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mt-5">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="bg-[#F7F5F0] text-[#5F6B68] text-xs font-medium px-3 py-2 rounded-lg border border-[#E8E6DF]"
            >
              {amenity}
            </span>
          ))}
        </div>

        {/* Price and Details */}
        <div className="border-t border-[#E8E6DF] mt-5 pt-5 flex items-center justify-between gap-3">

          <div>
            <p className="text-xs text-[#89938F] font-medium">
              Starting from
            </p>

            <p className="text-xl font-bold text-[#142D2B] mt-1">
              ₹{hotel.price.toLocaleString("en-IN")}
            </p>

            <p className="text-xs text-[#89938F]">
              per night
            </p>
          </div>

          <Link
            to={`/hotel/${hotel.id}`}
            className="flex items-center gap-2 bg-[#142D2B] hover:bg-[#1E403C] text-white px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
          >
            View Details
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </div>
    </div>
  );
}

export default HotelCard;
