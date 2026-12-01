import { Link } from "react-router-dom";
import { MapPin, Star } from "lucide-react";

function HotelCard({ hotel }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">

      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <div className="flex justify-between items-start gap-3">
          <h3 className="text-xl font-bold text-slate-800">
            {hotel.name}
          </h3>

          <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-lg text-sm">
            <Star size={15} fill="currentColor" />
            {hotel.rating}
          </div>
        </div>

        <p className="flex items-center gap-2 text-slate-500 mt-3">
          <MapPin size={17} />
          {hotel.city}
        </p>

        <p className="text-sm text-slate-500 mt-2">
          {hotel.reviews} reviews
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="bg-slate-100 text-slate-600 text-xs px-3 py-2 rounded-full"
            >
              {amenity}
            </span>
          ))}
        </div>

        <div className="border-t mt-5 pt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">
              Starting from
            </p>

            <p className="text-xl font-bold text-blue-700">
              ₹{hotel.price.toLocaleString("en-IN")}
              <span className="text-sm font-normal text-slate-500">
                {" "} / night
              </span>
            </p>
          </div>

          <Link
            to={`/hotel/${hotel.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition"
          >
            View Details
          </Link>
        </div>

      </div>
    </div>
  );
}

export default HotelCard;