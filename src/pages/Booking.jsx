
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  User,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  Star,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import hotels from "../data/hotels";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const hotel = hotels.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
  });

  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  // Calculate number of nights
  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;

    const start = new Date(`${formData.checkIn}T00:00:00`);
    const end = new Date(`${formData.checkOut}T00:00:00`);

    const difference = end - start;

    return difference > 0
      ? Math.ceil(difference / (1000 * 60 * 60 * 24))
      : 0;
  };

  const nights = calculateNights();
  const totalAmount = hotel ? nights * hotel.price : 0;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (new Date(`${formData.checkOut}T00:00:00`) <= new Date(`${formData.checkIn}T00:00:00`)) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const bookingId = `STY-${Date.now()}`;

    const booking = {
      bookingId,
      hotelId: hotel.id,
      hotelName: hotel.name,
      ...formData,
      nights,
      totalAmount,
      bookedAt: new Date().toISOString(),
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("stayeaseBookings") || "[]"
    );

    localStorage.setItem(
      "stayeaseBookings",
      JSON.stringify([...existingBookings, booking])
    );

    navigate(`/booking-confirmation/${bookingId}`);
  };

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F7F5F0]">
        <h1 className="text-3xl font-bold text-[#142D2B]">
          Hotel Not Found
        </h1>

        <Link
          to="/"
          className="mt-5 bg-[#142D2B] text-white px-6 py-3 rounded-xl"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const inputClass =
    "w-full bg-transparent p-3 text-sm text-[#142D2B] outline-none placeholder:text-[#A0A8A4]";

  const fieldClass =
    "flex items-center border border-[#E8E6DF] rounded-xl px-3 focus-within:border-[#C69B62] transition";

  return (
    <div className="min-h-screen bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Back Navigation */}
        <Link
          to={`/hotel/${hotel.id}`}
          className="inline-flex items-center gap-2 text-[#5F6B68] hover:text-[#C69B62] text-sm font-medium mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Hotel
        </Link>

        {/* Page Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-[#C69B62] uppercase tracking-[0.18em] text-xs font-bold mb-3">
            <span className="w-8 h-[2px] bg-[#C69B62]" />
            Reservation
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[#142D2B]">
            Complete Your Booking
          </h1>

          <p className="text-[#89938F] mt-3">
            Just a few details away from your next memorable stay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white border border-[#E8E6DF] rounded-2xl p-7 shadow-sm space-y-7"
          >
            {/* Guest Information */}
            <div>
              <h2 className="text-xl font-bold text-[#142D2B]">
                Guest Information
              </h2>

              <p className="text-sm text-[#89938F] mt-1">
                Enter the details of the primary guest.
              </p>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-[#142D2B] mb-2">
                Full Name
              </label>

              <div className={fieldClass}>
                <User size={18} className="text-[#C69B62]" />

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#142D2B] mb-2">
                Email Address
              </label>

              <div className={fieldClass}>
                <Mail size={18} className="text-[#C69B62]" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-[#142D2B] mb-2">
                Phone Number
              </label>

              <div className={fieldClass}>
                <Phone size={18} className="text-[#C69B62]" />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="border-t border-[#E8E6DF]" />

            {/* Stay Details */}
            <div>
              <h2 className="text-xl font-bold text-[#142D2B]">
                Your Stay Details
              </h2>

              <p className="text-sm text-[#89938F] mt-1">
                Select your check-in and check-out dates.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Check-in */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-[#142D2B] mb-2">
                  <CalendarDays size={17} className="text-[#C69B62]" />
                  Check-in
                </label>

                <input
                  type="date"
                  name="checkIn"
                  min={today}
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#E8E6DF] rounded-xl p-3 text-sm text-[#142D2B] outline-none focus:border-[#C69B62]"
                />
              </div>

              {/* Check-out */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-[#142D2B] mb-2">
                  <CalendarDays size={17} className="text-[#C69B62]" />
                  Check-out
                </label>

                <input
                  type="date"
                  name="checkOut"
                  min={formData.checkIn || today}
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#E8E6DF] rounded-xl p-3 text-sm text-[#142D2B] outline-none focus:border-[#C69B62]"
                />
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-[#142D2B] mb-2">
                <Users size={17} className="text-[#C69B62]" />
                Number of Guests
              </label>

              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full border border-[#E8E6DF] rounded-xl p-3 text-sm text-[#142D2B] bg-white outline-none focus:border-[#C69B62]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#142D2B] hover:bg-[#1E403C] text-white py-4 rounded-xl font-bold transition-all duration-300 shadow-md"
            >
              Confirm Booking
            </button>

            <p className="text-xs text-center text-[#89938F]">
              Please review your information before confirming.
            </p>
          </form>

          {/* Booking Summary */}
          <div className="h-fit bg-white border border-[#E8E6DF] rounded-2xl overflow-hidden shadow-sm">

            <img
              src={hotel.image}
              alt={hotel.name}
              className="w-full h-52 object-cover"
            />

            <div className="p-6">

              <div className="flex items-center gap-1 text-[#C69B62] text-sm font-semibold">
                <Star size={15} fill="currentColor" />
                {hotel.rating} / 5
              </div>

              <h2 className="text-xl font-bold text-[#142D2B] mt-2">
                {hotel.name}
              </h2>

              <p className="flex items-center gap-2 text-sm text-[#89938F] mt-2">
                <MapPin size={16} className="text-[#C69B62]" />
                {hotel.city}
              </p>

              <div className="border-t border-[#E8E6DF] my-6" />

              <h3 className="font-bold text-[#142D2B] mb-4">
                Price Summary
              </h3>

              <div className="flex justify-between text-sm text-[#5F6B68] mb-3">
                <span>Price per night</span>
                <span>
                  ₹{hotel.price.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between text-sm text-[#5F6B68] mb-3">
                <span>Number of nights</span>
                <span>{nights}</span>
              </div>

              <div className="flex justify-between text-sm text-[#5F6B68] mb-4">
                <span>Guests</span>
                <span>{formData.guests}</span>
              </div>

              <div className="border-t border-[#E8E6DF] pt-4">
                <div className="flex justify-between items-center gap-3">
                  <span className="font-bold text-[#142D2B]">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold text-[#142D2B]">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="text-xs text-[#89938F] mt-2">
                  {nights > 0
                    ? `${nights} night${nights > 1 ? "s" : ""} selected`
                    : "Select dates to calculate total"}
                </p>
              </div>

              <div className="flex items-center gap-2 mt-6 bg-[#F7F5F0] p-3 rounded-xl">
                <ShieldCheck
                  size={19}
                  className="text-[#C69B62] shrink-0"
                />

                <p className="text-xs text-[#5F6B68]">
                  Your booking details are saved in this demo application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
