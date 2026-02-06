import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Header = ({ toggleSidebar, onSearch }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [search, setSearch] = useState("");

  const getInitial = (email) => {
    if (!email) return "U";
    return email.charAt(0).toUpperCase();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/auth");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(search);
  };

  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="flex items-center justify-between px-4 py-3">
        
        {/* Left: Menu + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="text-2xl font-bold hover:text-red-500"
          >
            ☰
          </button>

          <h1
            className="text-xl font-bold text-red-600 cursor-pointer"
            onClick={() => navigate("/")}
          >
            YouTubeClone
          </h1>
        </div>

        {/* Middle: Search */}
        <form
          onSubmit={handleSearch}
          className="flex w-[50%] max-w-xl"
        >
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-l-full px-4 py-2 outline-none focus:ring-2 focus:ring-red-400"
          />

          <button
            type="submit"
            className="bg-gray-100 border border-gray-300 rounded-r-full px-5 hover:bg-gray-200"
          >
            🔍
          </button>
        </form>

        {/* Right: User Actions */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {/* Profile Circle */}
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
                {getInitial(user.email)}
              </div>

              {/* My Channel Button */}
              <button
                onClick={() => navigate("/channel")}
                className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-700 transition"
              >
                My Channel
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="bg-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/auth")}
              className="bg-red-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-red-700 transition"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
