const categories = [
  "All",
  "Trending",
  "Gaming",
  "Music",
  "Education",
  "Technology",
  "React",
  "JavaScript",
];

const Filters = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap
            ${
              selectedCategory === cat
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filters;