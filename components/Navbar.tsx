"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaGlobe, FaBars, FaTimes } from "react-icons/fa";
import { NavbarLinks } from "@/constants";

const Navbar = () => {

  const [menuIsOpen, setMenuIsOpen] = useState(false);

  const navLinks = NavbarLinks.en;

  return (
    <header className="w-full h-22 border-[#5ffbfc] border-b-1 page-bg fixed top-0 left-0 z-50 ">
        <div className="w-full h-full padding-x flex items-center justify-between">
            <div className="w-28 h-16 sm:w-32 sm:h-20 relative">
                <Link href="/">
                    <Image src="/logo.png" alt="Logo" fill className="object-contain cursor-pointer " />
                </Link>
            </div>

            <div className="hidden md:flex items-center justify-end gap-8">
                <nav className="flex gap-4">
                    {navLinks.map((link) => {
                        // I have to change 
                        return(<Link className="navLinks" href={link.id} key={link.title} >{link.title}</Link>)
                    })}
                </nav>
                <button
                    type="button"
                    className="text-white"
                >
                    <FaGlobe size={24} />
                </button>
            </div>

            <button
              type="button"
              className="block text-white md:hidden"
              onClick={() => setMenuIsOpen(!menuIsOpen)}
            >
              {menuIsOpen
                ? (<FaTimes size={24} />)
                : (<FaBars size={24} />)
              }
            </button>

        </div>

              {menuIsOpen && (
                <div className="w-screen h-[calc(100vh-80px)] fixed top-22 left-0 page-bg flex items-center justify-center"
                  onClick={() => setMenuIsOpen(false) }>
                  <div className="w-sm h-fit flex flex-col gap-4 items-center">
                    {navLinks.map((link) => {
                        // I have to change 
                        return(<Link className="navLinks text-lg" href={link.id} key={link.title} >{link.title}</Link>)
                    })}

                    <button
                        type="button"
                        className="text-white mt-2"
                    >
                        <FaGlobe size={24} />
                    </button>
                  </div>
                </div>
              )}
    </header>
  )
}

export default Navbar;