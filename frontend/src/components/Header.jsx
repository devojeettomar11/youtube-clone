import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Header = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [search, setSearch] = useState("");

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

  const firstLetter = user?.email
    ? user.email.charAt(0).toUpperCase()
    : "U";

  return (
    <header className="fixed top-0 left-0 w-full h-[70px] bg-white border-b shadow-sm flex items-center justify-between px-4 z-50">
      
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="text-2xl font-bold text-gray-700 hover:text-black"
        >
          ☰
        </button>

        {/* Real YouTube Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer select-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="24"
            viewBox="0 0 24 24"
            fill="red"
          >
            <path d="M23.498 6.186a2.977 2.977 0 0 0-2.097-2.104C19.507 3.5 12 3.5 12 3.5s-7.507 0-9.401.582A2.977 2.977 0 0 0 .502 6.186C0 8.093 0 12 0 12s0 3.907.502 5.814a2.977 2.977 0 0 0 2.097 2.104C4.493 20.5 12 20.5 12 20.5s7.507 0 9.401-.582a2.977 2.977 0 0 0 2.097-2.104C24 15.907 24 12 24 12s0-3.907-.502-5.814ZM9.75 15.568V8.432L15.818 12 9.75 15.568Z" />
          </svg>

          <h1 className="text-xl font-bold text-black">
            YouTube <span className="text-gray-500 text-sm font-medium">Clone</span>
          </h1>
        </div>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="flex items-center w-[45%] max-w-xl bg-gray-100 rounded-full overflow-hidden border"
      >
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 bg-transparent outline-none"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-gray-200 hover:bg-gray-300"
        >
          🔍
        </button>
      </form>

      {/* Right */}
      <div className="flex items-center gap-4">
        {token ? (
          <>
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700">
              {firstLetter}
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
            className="bg-red-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-700"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
