import { createSlice } from "@reduxjs/toolkit";

const videosSlice = createSlice({
    name:"videos",
    initialState:{
        youtube_videos:null,
    },
    reducers:{
        addYoutube_videos:(state, action) => {
            state.youtube_videos = action.payload;
        }
    }
})

export const {addYoutube_videos} = videosSlice.actions;

export default videosSlice.reducer;