import React from "react";
import SideBar from "./SideBar";
import VideoContainer from "./VideoContainer";

const MainContainer = ({open}) => {

    return(
        <div className="flex relative">
        { open && <SideBar/>}
        <VideoContainer/>
        </div>
    );
}
export default MainContainer;