const Filters = ({ onFilter }) => {
  const categories = ["All", "React", "JavaScript", "Music", "Gaming", "Education", "Technology"];

  return (
    <div className="flex gap-3 flex-wrap">
      {categories.map((cat, index) => (
        <button
          key={index}
          onClick={() => onFilter(cat)}
          className="px-5 py-2 rounded-full bg-white shadow-sm border hover:bg-gray-100 font-semibold text-sm"
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filters;
