import React, { useState } from "react";
import Header from "./Header";
import MainContainer from "./MainContainer";

const Body = () => {
   const [open, setOpen] = useState(true);
   console.log("body", open)
     return(
        <>
        <Header setOpen={() => setOpen(!open)}/>
        <MainContainer open={open}/>
        </>
     )
}
export default Body;