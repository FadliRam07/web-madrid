const PlayerSearch = ({ searchQuery, setSearchQuery, categories, selectedCategory, handleCategorySelect }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
      <div className="relative w-full md:w-1/2">
        <input
          type="text"
          placeholder="Search players..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-madridDark border border-madridGold/30 rounded-full py-3 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-madridGold focus:border-transparent"
        />
        <i className="fas fa-search absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
      </div>
      
      <div className="flex flex-wrap justify-center md:justify-end space-x-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => handleCategorySelect(category.id)}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              selectedCategory === category.id
                ? 'bg-madridGold text-madridBlack'
                : 'bg-madridDark text-gray-300 hover:bg-madridBlue'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PlayerSearch;