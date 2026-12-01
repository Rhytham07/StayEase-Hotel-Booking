import { useParams, Link } from "react-router-dom";
import { MapPin, Star, ArrowLeft } from "lucide-react";
import hotels from "../data/hotels";

function HotelDetails() {
  const { id } = useParams();

  const hotel = hotels.find(
    (item) => item.id === Number(id)
  );

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold">
          Hotel Not Found
        </h1>

        <Link to="/" className="text-blue-600 mt-4">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-blue-600 mb-8"
      >
        <ArrowLeft size={18} />
        Back to Hotels
      </Link>

      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-96 object-cover rounded-2xl"
      />

      <div className="mt-8">

        <div className="flex flex-wrap justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              {hotel.name}
            </h1>

            <p className="flex items-center gap-2 text-slate-500 mt-3">
              <MapPin size={18} />
              {hotel.city}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg h-fit">
            <Star size={18} fill="currentColor" />
            {hotel.rating} / 5
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">
            Hotel Amenities
          </h2>

          <div className="flex flex-wrap gap-3">
            {hotel.amenities.map((amenity) => (
              <span
                key={amenity}
                className="bg-slate-100 px-4 py-3 rounded-lg text-slate-700"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-blue-50 p-6 rounded-2xl">
          <p className="text-slate-600">
            Price per night
          </p>

          <p className="text-3xl font-bold text-blue-700 mt-2">
            ₹{hotel.price.toLocaleString("en-IN")}
          </p>

          <Link
            to={`/booking/${hotel.id}`}
            className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Book Now
          </Link>
        </div>

      </div>
    </div>
  );
}

export default HotelDetails;