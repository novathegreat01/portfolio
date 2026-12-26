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
            <nav className="sticky top-4 z-50 m-5 flex items-center justify-between  bg-white border border-gray-200 p-2 px-6 rounded-full shadow shadow-md shadow-gray-400">
                <h2 className="text-black font-bold text-2xl ">Idehen Jefferson</h2>
                <ul className="hidden md:hidden lg:flex lg:items-center lg:justify-between lg:gap-6 lg:p-4 ">
                    <li ><NavLink to="/" className={({isActive})=>isActive ? "bg-black text-white font-bold text-xl px-3 py-2 rounded-xl ":"font-bold text-xl text-black px-3 py-2 hover:text-2xl"}>Home</NavLink></li>
                    <li ><NavLink to="/about" className={({isActive})=>isActive ? "bg-black text-white font-bold text-xl px-3 py-2 rounded-xl":"font-bold text-xl text-black px-3 py-2 hover:text-2xl"}>About</NavLink></li>
                    <li ><NavLink to="/services" className={({isActive})=>isActive ? "bg-black text-white font-bold text-xl px-3 py-2 rounded-xl":"font-bold text-xl text-black px-3 py-2 hover:text-2xl"}>Services</NavLink></li>
                    <li ><NavLink to="/contact" className={({isActive})=>isActive ? "bg-black text-white font-bold text-xl px-3 py-2 rounded-xl":"font-bold text-xl text-black px-3 py-2 hover:text-2xl"}>Contact</NavLink></li>
                    
                </ul>
                <button type="button" aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} className="text-black font-bold text-4xl lg:hidden" onClick={handleclick}>{isOpen ? <IoMdClose /> : <IoIosMenu />}</button>

                {isOpen && (
                    <ul className="absolute z-50 top-full left-0 right-0 mt-2 rounded-4xl bg-white  p-4 flex flex-col items-center gap-4 lg:hidden">
                        <li className="w-full text-center"><NavLink to="/" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-black text-white font-bold text-xl px-6 py-2 rounded-full":"block w-full font-bold border border-black text-xl text-black px-6 py-2 rounded-full hover:font-bold hover:text-2xl"}>Home</NavLink></li>
                        <li className="w-full text-center"><NavLink to="/about" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-black text-white font-bold text-xl px-6 py-2 rounded-full":"block w-full font-bold border border-black text-xl text-black px-6 py-2 rounded-full hover:font-bold hover:text-2xl"}>About</NavLink></li>
                        <li className="w-full text-center"><NavLink to="/services" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-black text-white font-bold text-xl px-6 py-2 rounded-full":"block w-full font-bold border border-black text-xl text-black px-6 py-2 rounded-full hover:font-bold hover:text-2xl"}>Services</NavLink></li>
                        <li className="w-full text-center"><NavLink to="/contact" onClick={toggleMenu} className={({isActive})=>isActive ? "block w-full bg-black text-white font-bold text-xl px-6 py-2 rounded-full":"block w-full font-bold border border-black text-xl text-black px-6 py-2 rounded-full hover:font-bold hover:text-2xl"}>Contact</NavLink></li>
                        
                    </ul>
                )}
                
            </nav>
        </>
    )
}

export default Navbar