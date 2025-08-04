import React from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { RiSearchLine } from "react-icons/ri";
import { CiBellOn } from "react-icons/ci";
import { FaUserLarge } from "react-icons/fa6";
import { buttonsList } from "../../utils/Constants";

const Header = ({ setOpen }) => {
    // console.log("head", setOpen);
    const handleClick = () => {
        setOpen();
    }
    return (
        <>
            <div className="w-full header flex flex-col fixed z-10 bg-white">
                <div className="w-[100%] flex items-center justify-between py-[10px] px-[25px]">
                    <div className="flex items-center gap-[25px]">
                        <RxHamburgerMenu className="text-[25px] cursor-pointer" onClick={handleClick} />
                        <img src="https://logos-world.net/wp-content/uploads/2020/04/YouTube-Logo.png" alt="youtube" className="w-[95px]" />
                    </div>
                    <div>
                        <form className="flex items-center">
                            <input type="text" placeholder="search.." className="border-[1px] w-[450px] py-[7px] px-[10px] rounded-l-[25px] outline-none" />
                            <RiSearchLine className="text-[40px] bg-[rgba(0,0,0,0.9)] w-[70px] text-white py-[7px] px-[10px] rounded-r-[25px]" />
                        </form>
                    </div>
                    <div className="flex items-center gap-[20px]">
                        <CiBellOn className="text-[30px] text-gray-500 font-bold" />
                        <FaUserLarge className="text-[35px] bg-black text-gray-300 py-[5px] px-[8px] rounded-[50%]" />
                    </div>
                </div>
                <div className="flex overflow-x-hidden gap-[20px] px-[25px] py-[10px] items-center justify-center">
                    {buttonsList.map((btn, i) => <button
                        key={i} className="bg-gray-300 py-[5px] px-[10px] text-[16px] rounded-[8px] cursor-pointer">{btn}</button>)}
                </div>
            </div>
        </>
    )
}
export default Header;