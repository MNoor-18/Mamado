'use client';

import Link from "next/link";

const NavButton = ({children, url, className}: {children: React.ReactNode, url: string, className?: string}) => (
    <Link href={url}>
      <button
        type="button"
        className={`px-2 py-1 rounded-lg cursor-pointer ${className}`}
      >
        {children}
      </button>
    </Link>
  )

export default NavButton;