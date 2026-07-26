import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: null,
  reducers: {
    addFeed: (state, action) => action.payload,
    removeFeed: (state, action) => null,
    modifyFeed: (state, action) => {
      return state.filter((user) => user._id != action.payload);
    },
  },
});

export const { addFeed, modifyFeed } = feedSlice.actions;
export default feedSlice.reducer;
