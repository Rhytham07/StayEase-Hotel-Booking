
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Star,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Wifi,
  Coffee,
  Waves,
  Dumbbell,
  Car,
  Utensils,
} from "lucide-react";

import hotels from "../data/hotels";

function HotelDetails() {
  const { id } = useParams();

  const hotel = hotels.find(
    (item) => item.id === Number(id)
  );

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F5F0]">
        <h1 className="text-3xl font-bold text-[#142D2B]">
          Hotel Not Found
        </h1>

        <p className="text-[#89938F] mt-3">
          Sorry, we couldn't find the hotel you're looking for.
        </p>

        <Link
          to="/"
          className="mt-6 bg-[#142D2B] text-white px-6 py-3 rounded-xl"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const amenityIcons = [
    Wifi,
    Coffee,
    Waves,
    Dumbbell,
    Car,
    Utensils,
  ];

  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Back Navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#5F6B68] hover:text-[#C69B62] font-medium text-sm mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Hotels
        </Link>

        {/* Hotel Heading */}
        <div className="flex items-end justify-between flex-wrap gap-5 mb-7">
          <div>
            <div className="flex items-center gap-2 text-[#C69B62] uppercase tracking-[0.18em] text-xs font-bold mb-3">
              <span className="w-8 h-[2px] bg-[#C69B62]" />
              StayEase Collection
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-[#142D2B]">
              {hotel.name}
            </h1>

            <p className="flex items-center gap-2 text-[#89938F] mt-3">
              <MapPin size={17} className="text-[#C69B62]" />
              {hotel.city}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white border border-[#E8E6DF] px-4 py-3 rounded-xl shadow-sm">
            <Star
              size={19}
              fill="#C69B62"
              className="text-[#C69B62]"
            />

            <span className="font-bold text-[#142D2B]">
              {hotel.rating} / 5
            </span>

            <span className="text-sm text-[#89938F]">
              ({hotel.reviews} reviews)
            </span>
          </div>
        </div>

        {/* Hotel Image */}
        <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <div className="absolute bottom-6 left-7 text-white">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-white/80">
              Your next destination
            </p>

            <p className="text-2xl font-bold mt-2">
              Experience comfort. Experience luxury.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">

          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* About Hotel */}
            <div className="bg-white border border-[#E8E6DF] rounded-2xl p-7">
              <h2 className="text-2xl font-bold text-[#142D2B]">
                About This Stay
              </h2>

              <p className="text-[#5F6B68] leading-7 mt-4">
                Discover a comfortable and memorable stay at {hotel.name}.
                Located in {hotel.city}, this property offers a welcoming
                atmosphere and thoughtful amenities to make your trip
                enjoyable.
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white border border-[#E8E6DF] rounded-2xl p-7">
              <h2 className="text-2xl font-bold text-[#142D2B]">
                Hotel Amenities
              </h2>

              <p className="text-[#89938F] text-sm mt-2">
                Everything you need for a comfortable stay.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                {hotel.amenities.map((amenity, index) => {
                  const Icon =
                    amenityIcons[index % amenityIcons.length];

                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 bg-[#F7F5F0] border border-[#E8E6DF] rounded-xl p-4"
                    >
                      <Icon
                        size={20}
                        className="text-[#C69B62] shrink-0"
                      />

                      <span className="text-sm font-medium text-[#142D2B]">
                        {amenity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Guest Experience */}
            <div className="bg-white border border-[#E8E6DF] rounded-2xl p-7">
              <h2 className="text-2xl font-bold text-[#142D2B]">
                Guest Experience
              </h2>

              <div className="flex items-center gap-4 mt-5">
                <div className="bg-[#F7F5F0] rounded-xl p-4">
                  <Star
                    size={27}
                    fill="#C69B62"
                    className="text-[#C69B62]"
                  />
                </div>

                <div>
                  <p className="text-2xl font-bold text-[#142D2B]">
                    {hotel.rating} / 5
                  </p>

                  <p className="text-sm text-[#89938F]">
                    Based on {hotel.reviews} guest reviews
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Booking Card */}
          <div>
            <div className="bg-white border border-[#E8E6DF] rounded-2xl p-7 shadow-lg sticky top-28">

              <p className="text-sm text-[#89938F] font-medium">
                Your stay starts from
              </p>

              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-bold text-[#142D2B]">
                  ₹{hotel.price.toLocaleString("en-IN")}
                </span>

                <span className="text-sm text-[#89938F]">
                  / night
                </span>
              </div>

              <div className="border-t border-[#E8E6DF] my-6" />

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="text-[#C69B62]"
                  />

                  <span className="text-sm text-[#5F6B68]">
                    Comfortable accommodation
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck
                    size={19}
                    className="text-[#C69B62]"
                  />

                  <span className="text-sm text-[#5F6B68]">
                    Secure booking experience
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock
                    size={19}
                    className="text-[#C69B62]"
                  />

                  <span className="text-sm text-[#5F6B68]">
                    Easy booking process
                  </span>
                </div>
              </div>

              <Link
                to={`/booking/${hotel.id}`}
                className="flex items-center justify-center w-full mt-8 bg-[#142D2B] hover:bg-[#1E403C] text-white px-6 py-4 rounded-xl font-bold transition-all duration-300 shadow-md"
              >
                Book This Hotel
              </Link>

              <p className="text-xs text-center text-[#89938F] mt-4">
                Continue to complete your booking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;