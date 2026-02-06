import { useNavigate } from "react-router-dom";

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();

  return (
    <aside
      className={`fixed top-[64px] left-0 h-[calc(100vh-64px)] bg-white border-r shadow-sm transition-all duration-300 z-40
      ${isOpen ? "w-56" : "w-0 overflow-hidden"}`}
    >
      <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <div className="p-4 space-y-5">
          <h2 className="text-gray-500 text-sm font-semibold uppercase">
            Menu
          </h2>

          <nav className="space-y-2">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 font-medium"
            >
              🏠 Home
            </button>

            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 font-medium">
              🔥 Trending
            </button>

            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 font-medium">
              🎮 Gaming
            </button>

            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 font-medium">
              🎵 Music
            </button>

            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 font-medium">
              📂 Library
            </button>

            <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-gray-100 font-medium">
              🕒 History
            </button>
          </nav>

          <hr />

          {/* Fake Subscriptions list */}
          <h2 className="text-gray-500 text-sm font-semibold uppercase">
            Subscriptions
          </h2>

          <div className="space-y-3">
            {["PewDiePie", "MrBeast", "Justin Bieber", "5-Minute Crafts", "Nas Daily"].map(
              (name, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 px-2 py-2 rounded-lg"
                >
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700">
                    {name.charAt(0)}
                  </div>
                  <p className="text-sm font-medium">{name}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
