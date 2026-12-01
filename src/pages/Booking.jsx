
import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  User,
  Mail,
  Phone,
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    if (formData.phone.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    const bookingId = `STY-${Date.now()}`;

    const booking = {
      bookingId,
      hotelId: hotel.id,
      hotelName: hotel.name,
      ...formData,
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
    <div className="max-w-6xl mx-auto px-6 py-10">
      <Link
        to={`/hotel/${hotel.id}`}
        className="flex items-center gap-2 text-blue-600 mb-8"
      >
        <ArrowLeft size={18} />
        Back to Hotel
      </Link>

      <h1 className="text-3xl font-bold text-slate-800 mb-2">
        Complete Your Booking
      </h1>

      <p className="text-slate-500 mb-8">
        Enter your details to continue with your reservation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <form
          onSubmit={handleSubmit}
          className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm space-y-5"
        >
          <h2 className="text-xl font-bold">
            Guest Information
          </h2>

          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <User size={18} className="text-slate-400" />

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Mail size={18} className="text-slate-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Phone Number
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Phone size={18} className="text-slate-400" />

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-medium">
                Check-in
              </label>

              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Check-out
              </label>

              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Guests
            </label>

            <div className="flex items-center border rounded-lg px-3">
              <Users size={18} className="text-slate-400" />

              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full p-3 outline-none bg-white"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Confirm Booking
          </button>
        </form>

        <div className="bg-white p-5 rounded-2xl shadow-sm h-fit">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-40 object-cover rounded-xl"
          />

          <h2 className="text-xl font-bold mt-4">
            {hotel.name}
          </h2>

          <p className="text-slate-500 mt-1">
            {hotel.city}
          </p>

          <div className="border-t mt-5 pt-5">
            <p className="text-slate-500">
              Price per night
            </p>

            <p className="text-2xl font-bold text-blue-700 mt-1">
              ₹{hotel.price.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
