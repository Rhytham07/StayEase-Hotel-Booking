
import { Link, useParams } from "react-router-dom";
import { CheckCircle, CalendarDays, Users, MapPin } from "lucide-react";

function Confirmation() {
  const { bookingId } = useParams();

  const bookings = JSON.parse(
    localStorage.getItem("stayeaseBookings") || "[]"
  );

  const booking = bookings.find(
    (item) => item.bookingId === bookingId
  );

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Booking not found</h2>
        <Link to="/" className="mt-4 text-blue-600">
          Go to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
        <CheckCircle className="mx-auto text-green-500" size={64} />

        <h1 className="text-3xl font-bold mt-5">
          Booking Confirmed!
        </h1>

        <p className="text-gray-500 mt-2">
          Your hotel booking has been saved successfully.
        </p>

        <div className="bg-green-50 rounded-xl p-4 mt-6">
          <p className="text-sm text-gray-500">Booking ID</p>
          <p className="text-xl font-bold text-green-700">
            {booking.bookingId}
          </p>
        </div>

        <div className="text-left mt-6 space-y-4">
          <h2 className="text-xl font-bold">{booking.hotelName}</h2>

          <p className="flex items-center gap-2">
            <Users size={18} /> {booking.fullName}
          </p>

          <p className="flex items-center gap-2">
            <CalendarDays size={18} />
            {booking.checkIn} to {booking.checkOut}
          </p>

          <p className="flex items-center gap-2">
            <MapPin size={18} />
            {booking.guests} Guest(s)
          </p>

          <p>Email: {booking.email}</p>
          <p>Phone: {booking.phone}</p>
        </div>

        <Link
          to="/"
          className="block mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Confirmation;
