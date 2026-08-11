import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  entities: {},
  ids: [],
};

const platformsSlice = createSlice({
  name: "platforms",
  initialState,

  reducers: {
    addPlatform: (state, action) => {
      const platform = action.payload;

      state.entities[platform.id] = platform;
      state.ids.push(platform.id);
    },

    updatePlatform: (state, action) => {
      const platform = action.payload;

      if (state.entities[platform.id]) {
        state.entities[platform.id] = platform;
      }
    },

    deletePlatform: (state, action) => {
      const platformId = action.payload;

      delete state.entities[platformId];
      state.ids = state.ids.filter((id) => id !== platformId);
    },
  },
});

export const {
  addPlatform,
  updatePlatform,
  deletePlatform,
} = platformsSlice.actions;

export default platformsSlice.reducer;