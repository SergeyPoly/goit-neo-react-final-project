import { createSlice } from '@reduxjs/toolkit';
import { fetchCamperDetails, fetchCampers } from './campersOps.js';

const handlePending = state => {
  state.loading = true;
};

const handleRejected = (state, action) => {
  state.loading = false;
  state.error = action.payload;
};

const campersSlice = createSlice({
  name: 'campers',
  initialState: {
    items: [],
    total: 0,
    selectedItem: null,
    loading: false,
    error: null,
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCampers.pending, handlePending)
      .addCase(fetchCampers.fulfilled, (state, action) => {
        const { items, total, loadMoreType } = action.payload;

        state.loading = false;
        state.error = null;
        state.items = loadMoreType ? [...state.items, ...items] : items || [];
        state.total = total || 0;
      })
      .addCase(fetchCampers.rejected, handleRejected)
      .addCase(fetchCamperDetails.pending, handlePending)
      .addCase(fetchCamperDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedItem = action.payload;
      })
      .addCase(fetchCamperDetails.rejected, handleRejected);
  },
});

export const campersReducer = campersSlice.reducer;

export const selectCampers = state => state.campers.items;
export const selectTotal = state => state.campers.total;
export const selectCamper = state => state.campers.selectedItem;
export const selectLoading = state => state.campers.loading;
export const selectError = state => state.campers.error;
