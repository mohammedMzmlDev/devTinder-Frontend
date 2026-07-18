import { configureStore } from "@reduxjs/toolkit";
import blablabla from "./userSlice";
import feedSlice from "./feedSlice";
const appStore = configureStore({
  reducer: {
    user: blablabla,
    feed: feedSlice,
  },
});

export default appStore;
