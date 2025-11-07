import React from 'react'
import { IoSearch } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";

const Navbar = () => {
    return (
        <>
            <nav className='w-full h-[100px] bg-amber-200 p-3 md:p-4 flex items-center justify-between z-30 bg-amber-200'>
                <div className='flex'>
                    <img className="w-[120px] md:w-[165px] ml-4 md:ml-[8%]"
                        src="/logo.png"
                        alt="Netflix Logo" />
                    <ul className='flex gap-8'>
                        <li>Home</li>
                        <li>TV Series</li>
                        <li>Movies</li>
                    </ul>
                </div>

                <div>
                    <IoSearch/>
                    <IoMdNotificationsOutline/>
                </div>


            </nav>
        </>
    )
}

export default Navbar
