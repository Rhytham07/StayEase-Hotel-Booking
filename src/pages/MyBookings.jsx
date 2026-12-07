
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Ticket,
  Trash2,
  Hotel,
  AlertCircle,
  CheckCircle2,
  Users,
  CreditCard,
  ArrowRight,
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
    <div className="min-h-screen bg-[#F7F5F0]">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Page Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-[#C69B62] uppercase tracking-[3px] text-xs font-bold mb-3">
              Your Travel Dashboard
            </p>

            <h1 className="text-4xl font-bold text-[#1C2927]">
              My Bookings
            </h1>

            <p className="text-[#89938F] mt-3">
              Manage your reservations and upcoming stays.
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center bg-[#142D2B] w-16 h-16 rounded-2xl">
            <Ticket size={30} className="text-[#D6B77A]" />
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="flex items-center gap-3 bg-green-50 text-green-700 border border-green-200 p-4 rounded-xl mb-6">
            <CheckCircle2 size={20} />
            <span className="font-medium">{success}</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 text-red-600 border border-red-200 p-4 rounded-xl mb-6">
            <AlertCircle size={20} />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Empty State */}
        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl p-14 text-center border border-[#E8E6DF] shadow-sm">

            <div className="bg-[#F7F5F0] w-24 h-24 rounded-full flex items-center justify-center mx-auto">
              <Hotel size={42} className="text-[#C69B62]" />
            </div>

            <h2 className="text-2xl font-bold text-[#1C2927] mt-7">
              No Bookings Yet
            </h2>

            <p className="text-[#89938F] mt-3 max-w-md mx-auto leading-relaxed">
              Your next memorable stay is just a few clicks away.
              Explore our handpicked hotels and plan your getaway.
            </p>

            <Link
              to="/"
              className="inline-flex items-center gap-2 mt-7 bg-[#142D2B] hover:bg-[#1E403C] text-white px-7 py-3.5 rounded-xl font-semibold transition-all duration-200"
            >
              <Hotel size={18} />
              Explore Hotels
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">

            {/* Booking Count */}
            <div className="flex items-center justify-between bg-white border border-[#E8E6DF] rounded-xl px-6 py-5">
              <div>
                <p className="text-sm text-[#89938F]">
                  Total Reservations
                </p>

                <p className="text-3xl font-bold text-[#142D2B] mt-1">
                  {bookings.length}
                </p>
              </div>

              <div className="bg-[#F7F5F0] p-4 rounded-xl">
                <Ticket size={25} className="text-[#C69B62]" />
              </div>
            </div>

            {/* Booking List */}
            {bookings.map((booking) => (
              <div
                key={booking.bookingId}
                className="bg-white rounded-2xl border border-[#E8E6DF] shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-[#142D2B] px-6 py-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[#D6B77A] text-xs uppercase tracking-widest font-semibold">
                      Hotel Reservation
                    </p>

                    <h2 className="text-xl font-bold text-white mt-1">
                      {booking.hotelName}
                    </h2>
                  </div>

                  <span className="bg-green-500/15 text-green-300 border border-green-400/20 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap">
                    Confirmed
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6">

                  <div className="mb-6">
                    <p className="text-xs text-[#89938F] uppercase tracking-wider">
                      Booking Reference
                    </p>

                    <p className="font-semibold text-[#142D2B] mt-1">
                      {booking.bookingId}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                    <div>
                      <div className="flex items-center gap-2 text-[#89938F] mb-2">
                        <CalendarDays size={17} />
                        <span className="text-xs">Check-in</span>
                      </div>

                      <p className="font-semibold text-[#1C2927] text-sm">
                        {booking.checkIn}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-[#89938F] mb-2">
                        <CalendarDays size={17} />
                        <span className="text-xs">Check-out</span>
                      </div>

                      <p className="font-semibold text-[#1C2927] text-sm">
                        {booking.checkOut}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-[#89938F] mb-2">
                        <Users size={17} />
                        <span className="text-xs">Guests</span>
                      </div>

                      <p className="font-semibold text-[#1C2927] text-sm">
                        {booking.guests}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-[#89938F] mb-2">
                        <CreditCard size={17} />
                        <span className="text-xs">Total Amount</span>
                      </div>

                      <p className="font-bold text-[#142D2B] text-sm">
                        {typeof booking.totalAmount === "number"
                          ? `₹${booking.totalAmount.toLocaleString("en-IN")}`
                          : "Not recorded"}
                      </p>
                    </div>

                  </div>

                  {/* Guest Details */}
                  <div className="mt-6 pt-5 border-t border-[#E8E6DF] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#89938F]">
                        Primary Guest
                      </p>

                      <p className="text-sm font-semibold text-[#1C2927] mt-1">
                        {booking.fullName}
                      </p>
                    </div>

                    <button
                      onClick={() => cancelBooking(booking.bookingId)}
                      className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                    >
                      <Trash2 size={16} />
                      Cancel Booking
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;
