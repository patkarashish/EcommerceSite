import { MapPin, ShoppingCartIcon } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown } from 'react-icons/fa'
import { Show, SignInButton, UserButton, } from '@clerk/react'
import { X } from 'lucide-react'
import { useCart } from "../context/CartContext";
import { useState } from "react";
import ResponsiveMenu from "./ResponsiveMenu";
import { HiMenuAlt3, HiMenuAlt1} from "react-icons/hi";

const Navbar = ({ location, getLoaction, openDropDown, setOpenDropDown }) => {

    const { cartItem } = useCart();
    const [openNav, setOpenNav] = useState(false)

    const toggleDropDown = () => {
        setOpenDropDown(!openDropDown)
    }

    return (
        <nav className="sticky top-0 z-50 bg-white py-3 shadow-2xl  shadow-gray-600 px-4 md:px-0">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                {/* logo section */}
                <div className="flex gap-7 items-center ">
                    <Link to={"/"}>
                        <h1 className="font-bold text-3xl"><span className="text-red-600 font-serif">OH</span>online</h1>
                    </Link>

                    <div className="md:flex gap-1 cursor-pointer text-gray-700 items-center hidden">
                        <MapPin className="text-red-600" />
                        <span className="font-semibold">{location ? <div className="-space-y-2">
                            <p>{location.county}</p>
                            <p>{location.state}</p>
                        </div> : "Add Address"}</span>
                        <FaCaretDown onClick={() => toggleDropDown()} />
                    </div>
                    {
                        openDropDown ? <div className="w-62.5 h-max shadow-2xl z-50 bg-white fixed top-16 left-80 border-2 p-5 border-gray-100 rounded-md  ">
                            <h1 className="font-semibold flex justify-between mb-4 text-xl">Change Location <span onClick={toggleDropDown} ><X className="bg-red-200 border-2 border-red-500 hover:bg-red-400 rounded-full" /></span></h1>
                            <button onClick={getLoaction} className="bg-red-600 text-white px-3 py-1 rounded-md cursor-pointer">Detect my location</button>
                        </div> : null
                    }
                </div>
                {/* Menu Section */}
                <nav className="flex gap-7 items-center">
                    <ul className="md:flex gap-7 items-center text-xl font-semibold hidden" >
                        <NavLink to={"/"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"}`}><li>Home</li></NavLink>
                        <NavLink to={"/products"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"}`}><li>Products</li></NavLink>
                        <NavLink to={"/about"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"}`}><li>About</li></NavLink>
                        <NavLink to={"/contact"} className={({ isActive }) => `${isActive ? "border-b-3 transition-all border-red-500" : "text-black"}`}><li>Contact</li></NavLink>
                    </ul>

                    <Link to={"/cart"} className="relative">
                        <ShoppingCartIcon className="h-7 w-7 " />
                        <span className="bg-red-500 px-2 absolute rounded-full -top-3 -right-3 text-white ">{cartItem.length}</span>
                    </Link>

                    <div className="hidden md:block">
                        <Show when="signed-out">
                            <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer" />
                            {/* <SignUpButton /> */}
                        </Show>

                        <Show when="signed-in">
                            <UserButton />
                        </Show>
                    </div>

                    {
                        openNav ? <HiMenuAlt3 onClick={()=> setOpenNav(false)} className='h-7 w-7 md:hidden'/> : <HiMenuAlt1 onClick={()=> setOpenNav(true)} className='h-7 w-7 md:hidden'/>
                    }
                </nav>
            </div>
            <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav}/>
        </nav>
    )
}

export default Navbar