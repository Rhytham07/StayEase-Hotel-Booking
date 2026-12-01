
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Ticket,
  Trash2,
  Hotel,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

function MyBookings() {
  const [bookings, setBookings] = useState(() => {
    try {
      const savedBookings = JSON.parse(
        localStorage.getItem("stayeaseBookings") || "[]"
      );

      return Array.isArray(savedBookings) ? savedBookings : [];
    } catch {
      return [];
    }
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const cancelBooking = (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      const updatedBookings = bookings.filter(
        (booking) => booking.bookingId !== bookingId
      );

      localStorage.setItem(
        "stayeaseBookings",
        JSON.stringify(updatedBookings)
      );

      setBookings(updatedBookings);
      setError("");
      setSuccess("Booking cancelled successfully.");

      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } catch {
      setError("Unable to cancel booking. Please try again.");
      setSuccess("");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Bookings
        </h1>

        <p className="text-slate-500 mt-2">
          View and manage your hotel reservations.
        </p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-2 bg-green-50 text-green-700 p-4 rounded-lg mb-5">
          <Ticket size={18} />
          {success}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 text-red-600 p-4 rounded-lg mb-5">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Empty State */}
      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">

          <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <Ticket size={38} className="text-blue-600" />
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mt-6">
            No Bookings Found
          </h2>

          <p className="text-slate-500 mt-3 max-w-md mx-auto">
            You haven't made any hotel bookings yet.
            Explore our hotels and plan your next stay!
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
          >
            <Hotel size={18} />
            Explore Hotels
          </Link>
        </div>
      ) : (

        /* Booking List */
        <div className="space-y-5">

          <p className="text-slate-600 font-medium">
            Total Bookings: {bookings.length}
          </p>

          {bookings.map((booking) => (
            <div
              key={booking.bookingId}
              className="bg-white rounded-xl shadow-sm border border-slate-100 p-6"
            >
              <div className="flex flex-col sm:flex-row justify-between gap-5">

                {/* Booking Details */}
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {booking.hotelName}
                  </h2>

                  <p className="text-sm text-slate-500 mt-2">
                    Booking ID: {booking.bookingId}
                  </p>

                  <p className="flex items-center gap-2 mt-4 text-slate-600">
                    <CalendarDays size={18} className="text-blue-600" />
                    {booking.checkIn} to {booking.checkOut}
                  </p>

                  <p className="flex items-center gap-2 mt-2 text-slate-600">
                    <MapPin size={18} className="text-blue-600" />
                    {booking.guests} Guest(s)
                  </p>

                  <p className="mt-2 text-slate-600">
                    Guest: {booking.fullName}
                  </p>
                </div>

                {/* Cancel Button */}
                <button
                  onClick={() => cancelBooking(booking.bookingId)}
                  className="flex items-center justify-center gap-2 h-fit bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition"
                >
                  <Trash2 size={16} />
                  Cancel Booking
                </button>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
