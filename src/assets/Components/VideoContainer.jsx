import React from "react";
import Videos from "./Videos";
import useYoutubeVideos from "../../CustomHooks/useYoutubeVideos";
import { useSelector } from "react-redux";

const VideoContainer = () => {
   useYoutubeVideos();
   const videos = useSelector(store => store.videos.youtube_videos);
   // console.log("videos", videos)
   if(!videos) return;
     return(
        <div className="mt-[150px] mx-[30px] flex flex-wrap gap-[15px]">
        {videos?.map((video) => <Videos key={video.id} videos={video}/>)}
        </div>
     )
}
export default VideoContainer;