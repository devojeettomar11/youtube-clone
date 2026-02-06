const Sidebar = ({ isOpen }) => {
  return (
    <div
      className={`fixed top-16 left-0 h-[calc(100vh-64px)] w-56 bg-white shadow-lg transform transition-transform duration-300 z-40 
      ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="p-4 font-bold text-lg border-b">Menu</div>

      <ul className="p-4 space-y-3 text-gray-700 font-semibold">
        <li className="cursor-pointer hover:text-red-600">Home</li>
        <li className="cursor-pointer hover:text-red-600">Trending</li>
        <li className="cursor-pointer hover:text-red-600">Subscriptions</li>
        <li className="cursor-pointer hover:text-red-600">Library</li>
        <li className="cursor-pointer hover:text-red-600">History</li>
      </ul>
    </div>
  );
};

export default Sidebar;
