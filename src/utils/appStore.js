import { configureStore } from "@reduxjs/toolkit";
import blablabla from "./userSlice";

const appStore = configureStore({
  reducer: {
    user: blablabla,
  },
});

export default appStore;
