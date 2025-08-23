"use client";

import Link from "next/link";
import { useState, useEffect } from 'react';
// import { locale } from '@/utils';
import { navbarLinks } from '@/constants';

const NavLinks = ({ active="", className="", dir }: { active?: string, className?: string, dir?: string }) => {

    const [theActive, setTheActive] = useState(active || "home");

    const links = navbarLinks;

    useEffect(() => {
        setTheActive(active)
    }, [active])

    return (
        <nav dir={dir} className={`flex gap-4 ${className}`}>
            {links?.map((link) => {
                // I have to change
                return (
                    <Link 
                        className={`navLinks ${
                            theActive === link.id 
                            ? "text-amber-500" 
                            : "text-white"
                        }`} 
                        href={`#${link.id}`} 
                        key={link.id} 
                        onClick={() => setTheActive(link.id)}
                    >
                        {link.title}
                    </Link>)
            })}
        </nav>
    )
}

export default NavLinks;