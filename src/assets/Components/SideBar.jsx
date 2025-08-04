import React from "react";
import { LuHistory } from "react-icons/lu";
import { MdHome } from "react-icons/md";
import { SiYoutubeshorts } from "react-icons/si";
import { MdSubscriptions } from "react-icons/md";
import { AiOutlineLike } from "react-icons/ai";
import { MdOutlineWatchLater } from "react-icons/md";
import { CgPlayList } from "react-icons/cg";
import { GrGamepad } from "react-icons/gr";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { MdNewspaper } from "react-icons/md";
import { FaHospitalAlt } from "react-icons/fa";
import { MdOutlineCastForEducation } from "react-icons/md";
import { MdOutlineSportsScore } from "react-icons/md";
import { FaGraduationCap } from "react-icons/fa";
import { SiPodcastindex } from "react-icons/si";
import { GiHanger } from "react-icons/gi";


const SideBar = () => {
    return (
        <div className="flex flex-col sticky top-[0px] left-[0] gap-[10px] py-[10px] px-[15px] ml-[25px] mt-[150px] ">
            <div className="flex flex-col gap-[10px] home font-bold">
                <div className="flex items-center gap-[10px]">
                    <MdHome className="text-[25px]" />
                    <p className="text-[18px]">Home</p>
                </div>
                <div className="flex items-center gap-[10px]" >
                    <SiYoutubeshorts className="text-[22px]" />
                    <p className="text-[18px]">Shorts</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <MdSubscriptions className="text-[22px]" />
                    <p className="text-[18px]">Subscriptions</p>
                </div>

            </div>
            <div className="flex flex-col gap-[8px] pb-[10px] you font-bold text-gray-600">
                <h1 className="text-[20px] mb-[5px] text-black">You</h1>
                <div className="flex items-center gap-[10px]">
                    <LuHistory className="text-[20px]" />
                    <p>History</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <AiOutlineLike className="text-[20px]" />
                    <p>Liked Videos</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <MdOutlineWatchLater className="text-[20px]" />
                    <p>Watch Later</p>
                </div>
                <div className="flex items-center gap-[10px]" >
                    <CgPlayList className="text-[22px]" />
                    <p>Your Playlist</p>
                </div>
            </div>
            <div className="explore flex flex-col gap-[8px] font-bold text-gray-600">
                <h1 className="text-[20px] mb-[10px]  text-black">Explore</h1>
                <div className="flex items-center gap-[10px]">
                    <GrGamepad />
                    <p>Games</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <HiMiniShoppingBag />
                    <p>Shopping</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <MdNewspaper />
                    <p>News</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <FaHospitalAlt />
                    <p>Health</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <MdOutlineCastForEducation />
                    <p>Education</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <MdOutlineSportsScore />
                    <p>Sports</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <FaGraduationCap />
                    <p>Courses</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <FaGraduationCap />
                    <p>Fashion</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <SiPodcastindex />
                    <p>Podcasts</p>
                </div>
                <div className="flex items-center gap-[10px]">
                    <GiHanger />
                    <p>Beauty</p>
                </div>
            </div>
        </div>
    )
}
export default SideBar;