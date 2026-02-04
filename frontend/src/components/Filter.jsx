const categories = [
  "All",
  "React",
  "JavaScript",
  "Music",
  "Gaming",
  "Education",
  "Technology",
];

const Filters = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex gap-2 overflow-x-auto p-3 bg-white sticky top-[56px] z-30">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`px-4 py-1 rounded-full font-semibold whitespace-nowrap ${
            selectedCategory === cat
              ? "bg-black text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filters;
