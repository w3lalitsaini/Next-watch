import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import Link from 'next/link'
import { IoMdArrowDropdown } from "react-icons/io";
import { FaRegHeart, FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
    return (
        <>
            <header className='flex items-center justify-between py-4  px-16 bg-foreground text-background'>
                <div className="hidden">
                    <GiHamburgerMenu />
                    <RxCross2 />
                </div>

                <div className="text-2xl font-bold">
                    <Link href={"/"}>
                        w3 <span className='text-blue-600'>Watch</span>
                    </Link>
                </div>

                <nav className='hidden md:flex items-center gap-8 font-semibold'>
                    <Link href={"/"} className='hover:text-blue-600 hover:underline underline-offset-8'>
                        Home
                    </Link>
                    <Link href={"/about"} className='hover:text-blue-600 hover:underline underline-offset-8'>
                        About
                    </Link>
                    <Link href={"/shop"} className='hover:text-blue-600 hover:underline underline-offset-8'>
                        Shop
                    </Link>
                    <Link href={"/category"} className='flex items-center hover:text-blue-600 
                    hover:underline underline-offset-8'>
                        Category
                        <IoMdArrowDropdown className='text-2xl' />
                    </Link>
                    <Link href={"/contact"} className='hover:text-blue-600 
                    hover:underline underline-offset-8'>
                        Contact
                    </Link>
                </nav>

                <div className="flex items-center gap-6 text-xl">
                    <Link href={"/like"} className='hover:text-blue-600'>
                        <FaRegHeart />
                    </Link>
                    <Link href={"/shop"} className='hover:text-blue-600'>
                        <FaShoppingCart />
                    </Link>

                </div>

            </header>
        </>
    )
}

export default Navbar