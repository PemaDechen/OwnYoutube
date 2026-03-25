import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appSlice";
const configStore = configureStore({
  reducer: { app: appSlice },
});

export default configStore;
