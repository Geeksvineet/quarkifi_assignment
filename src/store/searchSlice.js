import { createSlice } from '@reduxjs/toolkit';

const loadSearchHistory = () => {
  try {
    const saved = localStorage.getItem('searchHistory');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const initialState = {
  history: loadSearchHistory(),
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    addSearchTerm: (state, action) => {
      const term = action.payload.trim();
      if (term && !state.history.includes(term)) {
        state.history = [term, ...state.history].slice(0, 5);
        localStorage.setItem('searchHistory', JSON.stringify(state.history));
      }
    },
    clearSearchHistory: (state) => {
      state.history = [];
      localStorage.removeItem('searchHistory');
    },
  },
});

export const { addSearchTerm, clearSearchHistory } = searchSlice.actions;
export default searchSlice.reducer;
