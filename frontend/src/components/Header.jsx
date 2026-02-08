import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Header = ({ toggleSidebar }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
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
          {/* ✅ Sidebar toggle visible on desktop also */}
          <button
            onClick={toggleSidebar}
            className="text-2xl font-bold"
          >
            ☰
          </button>

          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="text-red-600 text-2xl">▶</span>
            <span className="hidden sm:block">YouTube</span>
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
        <div className="flex items-center gap-2 min-w-[130px] justify-end">
          {user ? (
            <>
              {/* ✅ Desktop = Button, Mobile = Icon */}
              <Link
                to="/my-channel"
                className="hidden sm:flex bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-700"
              >
                My Channel
              </Link>

              {/* ✅ Mobile icon */}
              <Link
                to="/my-channel"
                className="sm:hidden w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white font-bold text-lg"
                title="My Channel"
              >
                {user?.name ? user.name.charAt(0).toUpperCase() : "M"}
              </Link>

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
              to="/login"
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
