import { IoIosMenu } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar(){

    const [isOpen, setIsOpen] = useState(false);

    function handleclick(){
        setIsOpen((open) => !open);
    }

    function toggleMenu(){
        setIsOpen(false);
    }
    return(
        <>
            <nav className="relative flex items-center justify-between  bg-blue-500 p-2 px-4 rounded-full m-4">
                <h2 className="text-white font-bold text-xl p-4">Idehen Jefferson</h2>
                <ul className="hidden md:hidden lg:flex lg:items-center lg:justify-between lg:gap-6 lg:p-4 ">
                    <li ><NavLink to="/" className={({isActive})=>isActive ? "bg-blue-100 text-blue-700 font-bold text-xl px-3 py-2 rounded-full":"font-semibold text-lg text-white px-3 py-2 rounded-full hover:font-bold hover:text-xl"}>Home</NavLink></li>
                    <li><NavLink to="/about" className={({isActive})=>isActive ? "bg-blue-100 text-blue-700 font-bold text-xl px-3 py-2 rounded-full":"font-semibold text-lg text-white px-3 py-2 rounded-full hover:font-bold hover:text-xl"}>About</NavLink></li>
                    <li><NavLink to="/services" className={({isActive})=>isActive ? "bg-blue-100 text-blue-700 font-bold text-xl px-3 py-2 rounded-full":"font-semibold text-lg text-white px-3 py-2 rounded-full hover:font-bold hover:text-xl"}>Services</NavLink></li>
                    <li><NavLink to="/contact" className={({isActive})=>isActive ? "bg-blue-100 text-blue-700 font-bold text-xl px-3 py-2 rounded-full":"font-semibold text-lg text-white px-3 py-2 rounded-full hover:font-bold hover:text-xl"}>Contact</NavLink></li>
                </ul>
                <button type="button" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} className="text-white font-bold text-4xl lg:hidden" onClick={handleclick}>{isOpen ? <IoMdClose /> : <IoIosMenu />}</button>

                {isOpen && (
                    <ul className="absolute z-50 top-full left-0 right-0 mt-1 rounded-4xl bg-blue-500 p-4 flex flex-col items-center gap-4 lg:hidden">
                        <li className="w-full text-center"><NavLink to="/" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-white text-blue-500 font-bold text-xl px-6 py-2 rounded-full":"block w-full font-semibold text-lg text-white px-6 py-2 rounded-full hover:font-bold hover:text-xl"}>Home</NavLink></li>
                        <li className="w-full text-center"><NavLink to="/about" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-white text-blue-500 font-bold text-xl px-6 py-2 rounded-full":"block w-full font-semibold text-lg text-white px-6 py-2 rounded-full hover:font-bold hover:text-xl"}>About</NavLink></li>
                        <li className="w-full text-center"><NavLink to="/services" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-white text-blue-500 font-bold text-xl px-6 py-2 rounded-full":"block w-full font-semibold text-lg text-white px-6 py-2 rounded-full hover:font-bold hover:text-xl"}>Services</NavLink></li>
                        <li className="w-full text-center"><NavLink to="/contact" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-white text-blue-500 font-bold text-xl px-6 py-2 rounded-full":"block w-full font-semibold text-lg text-white px-6 py-2 rounded-full hover:font-bold hover:text-xl"}>Contact</NavLink></li>
                    </ul>
                )}
                
            </nav>
        </>
    )
}

export default Navbar