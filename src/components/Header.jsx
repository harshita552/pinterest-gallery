import React, { useState, useCallback } from "react";
import { FiSearch, FiX } from "react-icons/fi";

export default function Header({ onSearch }) {
  const [queryInput, setQueryInput] = useState("");
  const [recentKeywords, setRecentKeywords] = useState([]); // recent searches

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      const keyword = queryInput.trim() || "nature";

      onSearch(keyword);

      // Update recent keywords (without duplicates, max 6)
      setRecentKeywords((prev) => {
        const newList = [keyword, ...prev.filter((k) => k !== keyword)];
        return newList.slice(0, 6);
      });
    },
    [queryInput, onSearch]
  );

  const handleClear = useCallback(() => {
    setQueryInput("");
    onSearch("nature"); // reset gallery to default nature images
  }, [onSearch]);

  const handleKeywordClick = (keyword) => {
    onSearch(keyword);
    setRecentKeywords((prev) => [keyword, ...prev.filter((k) => k !== keyword)].slice(0, 6));
    setQueryInput(keyword); // update input to clicked keyword
  };

  return (
    <header className="bg-gray-50 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:py-6 sm:px-6">
        <p className="text-gray-600 mx-1 mb-4 text-sm sm:text-base">
          Discover beautiful, high-quality images. Image gallery inspired from Pinterest
        </p>

        <form onSubmit={handleSubmit} className="flex-1 relative">
          <FiSearch className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" />

          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Search for images..."
            className="w-full rounded-full border border-gray-200 px-10 py-2 sm:px-12 sm:py-3 shadow-sm text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-300"
          />

          {queryInput && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <FiX className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}
        </form>

        {/* Recent Keywords */}
        {recentKeywords.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {recentKeywords.map((keyword) => (
              <button
                key={keyword}
                onClick={() => handleKeywordClick(keyword)}
                className="px-2.5 py-1 rounded-full bg-gray-200 text-gray-800 text-xs sm:text-sm hover:bg-gray-300 transition"
              >
                {keyword}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
