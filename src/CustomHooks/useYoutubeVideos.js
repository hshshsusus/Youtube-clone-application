import { useEffect } from "react";
import { YOUTUBE_API } from "../utils/Constants";
import { useDispatch } from "react-redux";
import { addYoutube_videos } from "../utils/Redux/videosSlice";

const useYoutubeVideos = () => {


    const dispatch = useDispatch();
    const getData = async () => {
        const data = await fetch(YOUTUBE_API);
        const json = await data.json();
        // console .log("videos",json.items);
        dispatch(addYoutube_videos(json?.items))

    }

    useEffect(() => {
        getData();
    },[])
}
export default useYoutubeVideos;

export  const convertISODuration = (duration) => {
        const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
        const matches = duration.match(regex);

        const hours = parseInt(matches[1] || 0);
        const minutes = parseInt(matches[2] || 0);
        const seconds = parseInt(matches[3] || 0);

        const pad = (num) => String(num).padStart(2, '0');

        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    }