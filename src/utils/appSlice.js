import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    isMenuOpen: true,
    videoList: [],
  },
  reducers: {
    toggleMenu: (state, payload) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    addVideosList: (state, action) => {
      state.videoList = action?.payload;
    },
  },
});

export default appSlice.reducer;
export const { toggleMenu, addVideosList } = appSlice.actions;
