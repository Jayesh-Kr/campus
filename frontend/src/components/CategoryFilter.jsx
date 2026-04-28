const categories = ['All', 'Food', 'Stationery', 'PG Accommodation'];

const CategoryFilter = ({ selectedCategory = 'All', onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const active = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`rounded-md border px-4 py-2 text-sm font-medium transition ${
              active
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-700'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
