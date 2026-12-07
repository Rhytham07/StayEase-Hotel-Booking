
import { Link, useNavigate } from "react-router-dom";
import { Hotel, LogOut, User, Compass } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinkClass =
    "text-sm font-medium text-white/80 hover:text-[#D6B77A] transition-colors duration-200";

  return (
    <nav className="sticky top-0 z-50 bg-[#142D2B] shadow-lg shadow-black/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="bg-[#C69B62] p-2 rounded-xl group-hover:bg-[#D6B77A] transition-colors">
            <Hotel size={23} className="text-[#142D2B]" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-white">
            Stay<span className="text-[#D6B77A]">Ease</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-9">
          <Link to="/" className={navLinkClass}>
            Home
          </Link>

          <Link to="/#hotels" className={navLinkClass}>
            Explore Hotels
          </Link>

          <Link to="/my-bookings" className={navLinkClass}>
            My Bookings
          </Link>
        </div>

        {/* Authentication Section */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-white">
                <div className="bg-white/10 p-2 rounded-full">
                  <User size={17} className="text-[#D6B77A]" />
                </div>

                <span className="text-sm font-medium">
                  {user?.name}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-white/10 hover:bg-red-500/20 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-[#C69B62] hover:bg-[#D6B77A] text-[#142D2B] px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm"
            >
              Login / Sign Up
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
