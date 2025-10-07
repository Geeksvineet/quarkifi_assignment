import { useState } from 'react';
import { Search, X, Clock } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addSearchTerm, clearSearchHistory } from '../store/searchSlice';

export const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const dispatch = useDispatch();
  const searchHistory = useSelector((state) => state.search.history);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(addSearchTerm(query.trim()));
      onSearch(query.trim());
      setShowHistory(false);
    }
  };

  const handleHistoryClick = (term) => {
    setQuery(term);
    onSearch(term);
    setShowHistory(false);
  };

  const handleClearHistory = () => {
    dispatch(clearSearchHistory());
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClick={() => setShowHistory(true)}
            placeholder="Search for movies..."
            className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>
      </form>

      {showHistory && searchHistory.length > 0 && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowHistory(false)}
          />
          <div className="absolute top-full mt-2 w-full bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-20 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Clock className="w-4 h-4" />
                <span>Recent Searches</span>
              </div>
              <button
                onClick={handleClearHistory}
                className="text-slate-400 hover:text-white text-sm transition"
              >
                Clear
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {searchHistory.map((term, index) => (
                <button
                  key={index}
                  onClick={() => handleHistoryClick(term)}
                  className="w-full px-4 py-3 text-left text-white hover:bg-slate-700 transition flex items-center justify-between group"
                >
                  <span>{term}</span>
                  <X className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition" />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
