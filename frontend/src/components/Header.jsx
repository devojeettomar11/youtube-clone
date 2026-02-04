import { Link } from "react-router-dom";

const Header = ({ toggleSidebar, searchQuery, setSearchQuery }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <header className="flex items-center justify-between px-4 py-2 bg-white shadow-md sticky top-0 z-50">
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="text-2xl font-bold"
        >
          ☰
        </button>
        <h1 className="text-xl font-bold text-red-600">YouTube</h1>
      </div>

      {/* Search */}
      <div className="flex w-[40%]">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full border px-3 py-1 rounded-l-full outline-none"
        />
        <button className="border px-4 rounded-r-full bg-gray-100">
          🔍
        </button>
      </div>

      {/* Right Side */}
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <p className="font-semibold text-gray-700">{user.username}</p>

            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.reload();
              }}
              className="text-sm bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/auth"
            className="border border-blue-600 text-blue-600 px-4 py-1 rounded-full font-semibold hover:bg-blue-50"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
