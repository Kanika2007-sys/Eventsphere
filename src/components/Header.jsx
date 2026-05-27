import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Header() {
  const navigate = useNavigate();
  const { setUser } = useApp(); // ✅ use setUser directly (safer than logout)

  const handleLogout = () => {
    // clear user
    setUser(null);

    // clear storage
    localStorage.removeItem("es_user");

    // redirect to login
    navigate("/attendee-login");
  };

  return (
    <header className="bg-white border border-gray-200 rounded-3xl px-8 py-4 shadow-sm">

      <div className="flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
            ✦
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            EventSphere
          </h1>
        </div>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-10">

          <Link to="/" className="text-purple-600 font-semibold border-b-2 border-purple-600 pb-1">
            Events
          </Link>

          <Link to="/tickets" className="text-gray-600 hover:text-purple-600 transition">
            My Tickets
          </Link>

          <Link to="/ai" className="text-gray-600 hover:text-purple-600 transition">
            AI Personalisation
          </Link>

          <Link to="/wishlist" className="text-gray-600 hover:text-purple-600 transition">
            Wishlist
          </Link>

          <Link to="/categories" className="text-gray-600 hover:text-purple-600 transition">
            Categories
          </Link>

          <Link to="/review" className="text-gray-600 hover:text-purple-600 transition">
            Reviews
          </Link>

        </nav>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-5">

          {/* NOTIFICATION */}
          <button className="text-gray-600 hover:text-purple-600 text-xl">
            🔔
          </button>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold transition"
          >
            Logout
          </button>

        </div>

      </div>
    </header>
  );
}

export default Header;