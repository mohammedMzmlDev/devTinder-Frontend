import { configureStore } from "@reduxjs/toolkit";
import blablabla from "./userSlice";
import feedSlice from "./feedSlice";
import connections from "./connections";
import friends from "./friendsSlice";
const appStore = configureStore({
  reducer: {
    user: blablabla,
    feed: feedSlice,
    connections: connections,
    friends: friends,
  },
});

export default appStore;
