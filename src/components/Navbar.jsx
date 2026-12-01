
import { Link, useNavigate } from "react-router-dom";
import { Hotel, Menu, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Hotel size={30} className="text-blue-600" />
          <span className="text-2xl font-bold text-slate-800">
            StayEase
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-600 hover:text-blue-600">
            Home
          </Link>

          <Link
            to="/#hotels"
            className="text-slate-600 hover:text-blue-600"
          >
            Explore Hotels
          </Link>

          <Link
            to="/my-bookings"
            className="text-slate-600 hover:text-blue-600"
          >
            My Bookings
          </Link>
        </div>

        {/* Authentication Section */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-slate-700">
                <User size={18} />
                <span className="font-medium">{user?.name}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium"
            >
              Login
            </Link>
          )}
        </div>

        {/* Menu Icon */}
        <button
          className="md:hidden text-slate-700"
          aria-label="Menu"
          type="button"
        >
          <Menu size={26} />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
