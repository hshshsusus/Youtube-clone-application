import {configureStore} from "@reduxjs/toolkit";
import videosReducer from "./videosSlice";

const appStore = configureStore({
    reducer:{
        videos:videosReducer,
    }
});

export default appStore;