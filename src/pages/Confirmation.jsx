
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle,
  CalendarDays,
  Users,
  MapPin,
  Mail,
  Phone,
  Hotel,
  ShieldCheck,
  ArrowRight,
  Clock,
  Copy,
} from "lucide-react";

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
      <div className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center px-6">
        <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-[#E8E6DF]">
          <Hotel size={45} className="mx-auto text-[#C69B62]" />

          <h2 className="text-2xl font-bold text-[#142D2B] mt-5">
            Booking Not Found
          </h2>

          <p className="text-[#89938F] mt-2">
            We couldn't find the booking details.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-[#142D2B] text-white px-6 py-3 rounded-xl"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  const nights =
    booking.nights ??
    Math.max(
      0,
      Math.round(
        (new Date(`${booking.checkOut}T00:00:00`) -
          new Date(`${booking.checkIn}T00:00:00`)) /
          (1000 * 60 * 60 * 24)
      )
    );

  const totalAmount =
    booking.totalAmount ??
    nights * (booking.pricePerNight || 0);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  const copyBookingId = () => {
    navigator.clipboard?.writeText(booking.bookingId);
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] px-6 py-14">
      <div className="max-w-3xl mx-auto">

        {/* Success Header */}
        <div className="text-center mb-9">
          <div className="w-20 h-20 mx-auto bg-[#E8F2EC] rounded-full flex items-center justify-center">
            <CheckCircle
              size={46}
              className="text-[#39845C]"
              strokeWidth={1.8}
            />
          </div>

          <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#C69B62] mt-7">
            Reservation Successful
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#142D2B] mt-3">
            Booking Confirmed!
          </h1>

          <p className="text-[#89938F] mt-3">
            Thank you for choosing StayEase. Your booking details are
            available below.
          </p>
        </div>

        {/* Booking Receipt */}
        <div className="bg-white rounded-3xl shadow-lg border border-[#E8E6DF] overflow-hidden">

          {/* Booking ID */}
          <div className="bg-[#142D2B] p-7 text-center">
            <p className="text-white/60 text-xs uppercase tracking-[0.18em] font-semibold">
              Your Booking Reference
            </p>

            <div className="flex items-center justify-center gap-3 mt-3">
              <h2 className="text-2xl font-bold text-[#D6B77A]">
                {booking.bookingId}
              </h2>

              <button
                type="button"
                onClick={copyBookingId}
                title="Copy Booking ID"
                className="text-white/70 hover:text-white transition"
              >
                <Copy size={17} />
              </button>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 rounded-full px-4 py-2 mt-4 text-xs">
              <CheckCircle size={14} />
              Booking Saved Successfully
            </div>
          </div>

          <div className="p-7 md:p-9">

            {/* Hotel Details */}
            <div>
              <div className="flex items-center gap-2 text-[#C69B62] uppercase tracking-wider text-xs font-bold">
                <Hotel size={16} />
                Hotel Information
              </div>

              <h2 className="text-2xl font-bold text-[#142D2B] mt-3">
                {booking.hotelName}
              </h2>

              <p className="text-sm text-[#89938F] mt-2">
                Your selected StayEase property
              </p>
            </div>

            <div className="border-t border-[#E8E6DF] my-7" />

            {/* Guest Details */}
            <div>
              <h3 className="font-bold text-[#142D2B] mb-5">
                Guest Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="flex items-start gap-3">
                  <Users size={19} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Guest Name</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {booking.fullName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users size={19} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Guests</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {booking.guests} Guest(s)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={19} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Email Address</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {booking.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={19} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Phone Number</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {booking.phone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E8E6DF] my-7" />

            {/* Stay Details */}
            <div>
              <h3 className="font-bold text-[#142D2B] mb-5">
                Stay Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="flex items-start gap-3">
                  <CalendarDays size={20} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Check-in</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {formatDate(booking.checkIn)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays size={20} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Check-out</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {formatDate(booking.checkOut)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Duration</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {nights} Night(s)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-[#C69B62] mt-1" />
                  <div>
                    <p className="text-xs text-[#89938F]">Location</p>
                    <p className="text-sm font-semibold text-[#142D2B] mt-1">
                      {booking.city || "Hotel Location"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-[#F7F5F0] rounded-2xl p-6 mt-8">
              <h3 className="font-bold text-[#142D2B] mb-4">
                Booking Summary
              </h3>

              <div className="flex justify-between text-sm text-[#5F6B68]">
                <span>Number of nights</span>
                <span>{nights}</span>
              </div>

              <div className="flex justify-between items-center border-t border-[#E8E6DF] pt-4 mt-4">
                <span className="font-bold text-[#142D2B]">
                  Total Amount
                </span>

                <span className="text-2xl font-bold text-[#142D2B]">
                  {booking.totalAmount != null
                    ? `₹${totalAmount.toLocaleString("en-IN")}`
                    : "Not recorded"}
                </span>
              </div>
            </div>

            {/* Confirmation Note */}
            <div className="flex items-start gap-3 mt-7 bg-[#EDF5EF] rounded-xl p-4">
              <ShieldCheck
                size={21}
                className="text-[#39845C] shrink-0"
              />

              <p className="text-sm text-[#426B50] leading-6">
                Your booking information has been saved successfully
                in this demo application.
              </p>
            </div>

            {/* Home Button */}
            <Link
              to="/"
              className="flex items-center justify-center gap-2 w-full mt-8 bg-[#142D2B] hover:bg-[#1E403C] text-white py-4 rounded-xl font-bold transition-all duration-300"
            >
              Back to Home
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>

        <p className="text-center text-xs text-[#89938F] mt-7">
          Thank you for booking with StayEase.
        </p>
      </div>
    </div>
  );
}

export default Confirmation;
