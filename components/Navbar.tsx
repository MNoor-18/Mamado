"use client";

// import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaPlay } from "react-icons/fa";
import { NavLinks, NavButton } from "@/components";

const Navbar = () => {

  const [menuIsOpen, setMenuIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full h-22 secondary-bg active:text-amber-400 hover:text-amber-300">
      <div className={"flex items-center justify-between w-full h-full padding-x"}>
        <div className="relative flex items-center h-16 w-28 sm:w-32 sm:h-20">
          <Link href="/">
            <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Logo</h1>
            {/* <Image src="/logo.png" alt="Logo" fill className="object-contain cursor-pointer " /> */}
          </Link>
        </div>

        <div className="items-center justify-end hidden gap-6 md:flex">
          <NavLinks dir="rtl" />

          <NavButton url="/videos">
            <FaPlay />
          </NavButton>
        </div>
        
        <button
          type="button"
          className="block md:hidden"
          onClick={() => setMenuIsOpen(!menuIsOpen)}
        >
          <FaBars size={24} />
        </button>
      </div>

      {menuIsOpen && (
        <div className="w-screen h-[calc(100vh-80px)] md:hidden fixed top-22 left-0 page-bg flex items-center justify-center"
          onClick={() => setMenuIsOpen(false) }>
          <div className="flex flex-col items-center gap-4 text-amber-950 w-sm h-fit">
            <NavLinks className="flex flex-col items-center gap-2" />

            <NavButton url="/">
              <FaPlay />
            </NavButton>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar;