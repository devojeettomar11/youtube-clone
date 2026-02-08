import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Header = ({ toggleSidebar }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/auth");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/?search=${search}`);
  };

  return (
    <div className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="h-[60px] flex items-center justify-between px-3 md:px-6 gap-3">
        
        {/* LEFT */}
        <div className="flex items-center gap-3 min-w-[110px]">
          {/* Sidebar Toggle */}
          <button onClick={toggleSidebar} className="text-2xl font-bold">
            ☰
          </button>

          {/* Real YouTube Logo */}
          <Link to="/" className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 90 20"
              className="h-6 sm:h-7"
            >
              {/* Play Icon */}
              <path
                fill="#FF0000"
                d="M19.7 3.3c-.2-.8-.9-1.4-1.7-1.6C16.3 1.3 10 1.3 10 1.3s-6.3 0-8 .4c-.8.2-1.5.8-1.7 1.6C0 5 0 10 0 10s0 5 .3 6.7c.2.8.9 1.4 1.7 1.6 1.7.4 8 .4 8 .4s6.3 0 8-.4c.8-.2 1.5-.8 1.7-1.6.3-1.7.3-6.7.3-6.7s0-5-.3-6.7z"
              />
              <path fill="#FFFFFF" d="M8 13.5V6.5L14 10 8 13.5z" />

              {/* Text */}
              <text
                x="24"
                y="15"
                fontFamily="Arial, Helvetica, sans-serif"
                fontSize="13"
                fontWeight="700"
                fill="#000"
              >
                YouTube
              </text>
            </svg>
          </Link>
        </div>

        {/* SEARCH */}
        <form onSubmit={handleSearch} className="flex flex-1 max-w-[520px]">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 px-4 py-2 rounded-l-full outline-none focus:ring-2 focus:ring-red-400 text-sm"
          />

          <button
            type="submit"
            className="border border-gray-300 px-5 rounded-r-full bg-gray-100 hover:bg-gray-200"
          >
            🔍
          </button>
        </form>

        {/* RIGHT */}
        <div className="flex items-center gap-2 min-w-[160px] justify-end">
          {user ? (
            <>
              {/* Desktop My Channel Button */}
              <Link
                to="/channel"
                className="hidden sm:flex bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-700"
              >
                My Channel
              </Link>

              {/* Mobile My Channel Icon */}
              <Link
                to="/channel"
                className="sm:hidden w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white font-bold text-lg"
                title="My Channel"
              >
                {user?.email ? user.email.charAt(0).toUpperCase() : "U"}
              </Link>

              {/* Gmail First Letter Icon (Always show both mobile + desktop) */}
              <div
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-800 font-bold text-lg"
                title={user.email}
              >
                {(user.email || "U").charAt(0).toUpperCase()}
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="bg-gray-200 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-300"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
