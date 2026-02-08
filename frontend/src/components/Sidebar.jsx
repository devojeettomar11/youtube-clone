import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-full w-full p-4 overflow-y-auto">
      <h2 className="text-gray-500 font-semibold text-sm mb-3">MENU</h2>

      <div className="space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200"
        >
          🏠 <span>Home</span>
        </Link>

        <Link
          to="/trending"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200"
        >
          🔥 <span>Trending</span>
        </Link>

        <Link
          to="/gaming"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200"
        >
          🎮 <span>Gaming</span>
        </Link>

        <Link
          to="/music"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200"
        >
          🎵 <span>Music</span>
        </Link>

        <Link
          to="/library"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200"
        >
          📁 <span>Library</span>
        </Link>

        <Link
          to="/history"
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200"
        >
          🕒 <span>History</span>
        </Link>
      </div>

      <hr className="my-4" />

      <h2 className="text-gray-500 font-semibold text-sm mb-3">
        SUBSCRIPTIONS
      </h2>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold">
            P
          </div>
          <p className="text-sm font-medium">PewDiePie</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold">
            M
          </div>
          <p className="text-sm font-medium">MrBeast</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold">
            J
          </div>
          <p className="text-sm font-medium">Justin Bieber</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold">
            5
          </div>
          <p className="text-sm font-medium">5-Minute Crafts</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center font-bold">
            N
          </div>
          <p className="text-sm font-medium">Nas Daily</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
