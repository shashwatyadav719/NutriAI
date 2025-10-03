import { configureStore } from "@reduxjs/toolkit";
import reducer from "./authSlice";
import themeReducer from "./themeSlice";

export  const store = configureStore({
    reducer:{
        auth:reducer,
        theme: themeReducer,
    },
})

