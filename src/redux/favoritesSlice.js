import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: [],
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const id = action.payload;
      const index = state.items.indexOf(id);

      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push(id);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;

export const selectFavorites = (state) => state.favorites.items;
export const selectIsFavorite = createSelector(
  [selectFavorites, (_, camperId) => camperId],
  (favorites, camperId) => favorites.includes(camperId)
);
