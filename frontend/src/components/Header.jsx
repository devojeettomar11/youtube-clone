import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [search, setSearch] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/auth");
  };

  const userLetter = user?.email ? user.email.charAt(0).toUpperCase() : "U";

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b z-50">
      <div className="flex items-center justify-between px-4 h-16">
        
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="text-2xl font-bold"
          >
            ☰
          </button>

          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="w-8 h-6 bg-red-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">▶</span>
            </div>

            <h1 className="text-xl font-bold">
              YouTube <span className="text-gray-500 font-medium text-sm">Clone</span>
            </h1>
          </div>
        </div>

        {/* Search */}
        <div className="flex w-[45%] max-w-xl">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-l-full px-4 py-2 outline-none"
          />
          <button className="border px-5 rounded-r-full bg-gray-100 hover:bg-gray-200">
            🔍
          </button>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700">
                {userLetter}
              </div>

              <button
                onClick={() => navigate("/channel")}
                className="bg-red-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-700"
              >
                My Channel
              </button>

              <button
                onClick={handleLogout}
                className="bg-gray-200 px-5 py-2 rounded-full font-semibold hover:bg-gray-300"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/auth")}
              className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700"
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
