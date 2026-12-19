import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
    return (
        <>
            <header className="text-gray-600 body-font bg-[#6B4226]">
                <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                    <Link className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0" to='/'>
                        <img src="icon.png" alt="Icon" className='w-15' />

                        <span className="ml-3 text-4xl text-[#FBF7F1] font-bold font-display" >  Home Decor </span>
                    </Link>
                    <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center font-display text-[#FBF7F1]">
                        <Link className="mr-5 hover:text-[#E8D7C5] hover:opacity-90" to='/'>Home</Link>
                        <Link className="mr-5 hover:text-[#E8D7C5] hover:opacity-90" to='/Shop'>Shop</Link>
                        <Link className="mr-5 hover:text-[#E8D7C5] hover:opacity-90" to='/Collections'>Collections</Link>
                        <Link className="mr-5 hover:text-[#E8D7C5] hover:opacity-90" to='/About'>About Us</Link>
                        <Link className="mr-5 hover:text-[#E8D7C5] hover:opacity-90" to='/Contact'>Contact</Link>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default Navbar