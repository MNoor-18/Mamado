"use client";

// import Image from 'next/image';
import Link from 'next/link';
import { SocialMedia } from '@/components';
import { ICopyright } from '@/types';


const Footer = ({ copyright, date }: { copyright: ICopyright, date: string}) => {

  return (
    <footer className="w-full h-fit py-10 border-t-1 border-[#5ffbfc] secondary-bg padding-x flex flex-col items-center gap-3">

        <div className="w-full flex flex-col lg:flex-row justify-between items-center gap-6 *:w-fit">
          <div className="relative flex items-center h-16 w-28 sm:w-32 sm:h-20">
            <Link href="/">
              <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Logo</h1>
              {/* <Image src="/logo.png" alt="Logo" fill className="object-contain cursor-pointer " /> */}
            </Link>
          </div>

          <div>
            <SocialMedia />
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-300 md:text-base">
            <Link href="/">
              <p>
                Terms&Conditions
              </p>
            </Link>
            
            <Link href="/">
              <p>
                Privacy
              </p>
            </Link>
          </div>
        </div>

        <hr className="w-full my-5 border-gray-500"/>

        <p className="text-xs text-center text-gray-400 sm:text-sm sm:mt-4">
          {copyright}{`©${date}`}
        </p>
    </footer>
  )
}

export default Footer;