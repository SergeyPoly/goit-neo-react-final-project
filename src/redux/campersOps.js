import { createAsyncThunk } from '@reduxjs/toolkit';
import { getCamperDetails, getCampers } from '../servives/campers-api.js';

export const fetchCampers = createAsyncThunk(
  'campers/fetchAll',
  async ({ loadMoreType }, { getState, rejectWithValue }) => {
    const { filters, campers } = getState();

    const params = {
      limit: 4,
      page: loadMoreType ? (campers.items.length / 4) + 1 : 1,
    };

    if (filters.location) {
      params.location = filters.location;
    }

    if (filters.vehicleType) {
      params.form = filters.vehicleType;
    }

    Object.keys(filters.vehicleEquipment).forEach((key) => {
      if (key === 'automatic' && filters.vehicleEquipment[key]) {
        params.transmission = 'automatic';
      } else {
        if (filters.vehicleEquipment[key]) {
          params[key] = true;
        }
      }
    });

    try {
      const result = await getCampers(params);
      return { ...result, loadMoreType };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchCamperDetails = createAsyncThunk(
  'campers/fetchCamperDetails',
  async ({ camperId }, thunkAPI) => {
    try {
      return getCamperDetails(camperId);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
