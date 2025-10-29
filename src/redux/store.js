import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import themeReducer from "./themeSlice";
import todoReducer from "./todoSlice";

const store = configureStore({
  reducer: {
    counter: counterReducer,
    theme: themeReducer,
    todo: todoReducer,
  },
});
export default store; //export the store so it can be used in other files
