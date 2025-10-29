import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  darkmode: false,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.darkmode = !state.darkmode;
    },
  },
});

// Export the action creator
export const { toggleTheme } = themeSlice.actions;

// Export the reducer
export default themeSlice.reducer;
