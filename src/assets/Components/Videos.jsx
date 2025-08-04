import React, { useEffect } from "react";
import { convertISODuration } from "../../CustomHooks/useYoutubeVideos";

const Videos = ({ videos }) => {
    // console.log("video", videos);
    const { contentDetails, snippet, statistics } = videos;
    const { channelTitle, title, publishedAt, thumbnails } = snippet;

    return (
        <div className="w-auto">
            <div className="w-auto relative">
                <img src={thumbnails?.medium?.url} alt="thumbnail" className="rounded-[18px] w-[280px]" />
                <p className="absolute right-[35px] bottom-[10px] bg-[rgba(0,0,0,0.8)] py-[2px] px-[4px] rounded-[5px] text-white text-[13px]">{convertISODuration(contentDetails.duration)}</p>
            </div>
            <div className="mx-[10px] mt-[5px]">
                <h1 className="w-[280px] h-[48px] text-[18px] font-bold overflow-hidden">{title}</h1>
                <p>{channelTitle}</p>
                <div className="flex">
                    <p>{Math.floor(statistics.viewCount / 1000)}K views</p>
                    <p>{publishedAt}</p>
                </div>
            </div>
        </div>
    )
}
export default Videos;