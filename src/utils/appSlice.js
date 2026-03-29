import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    isMenuOpen: true,
    videoList: [],
  },
  reducers: {
    toggleMenu: (state, action) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    closeMenu: (state, action) => {
      state.isMenuOpen = false;
    },
    addVideosList: (state, action) => {
      state.videoList = action?.payload;
    },
  },
});

export default appSlice.reducer;
export const { toggleMenu, closeMenu, addVideosList } = appSlice.actions;
