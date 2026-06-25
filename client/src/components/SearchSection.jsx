import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchSection = () => {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would redirect to a search results page or filter products
    console.log('Searching for:', query);
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-normal text-[#222222] mb-4">
          Search
        </h2>
        <p className="text-gray-600 mb-10">
          Use this section to help customers find the products they're looking for.
        </p>

        <form onSubmit={handleSearch} className="flex w-full max-w-3xl mx-auto border border-gray-200 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow">
          <input 
            type="text" 
            placeholder="What are you looking for?" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-grow px-6 py-4 outline-none text-gray-700 placeholder-gray-400"
          />
          <button 
            type="submit" 
            className="bg-[#b3e5fc] hover:bg-[#81d4fa] text-[#01579b] px-8 py-4 transition-colors flex items-center justify-center"
          >
            <FiSearch size={22} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default SearchSection;
