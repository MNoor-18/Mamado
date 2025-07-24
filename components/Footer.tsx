import Image from 'next/image';
import Link from 'next/link';
import { NavbarLinks, copyrightMessage } from "@/constants";
import SocialMedia from './SocialMedia';


const Footer = () => {

  const navLinks = NavbarLinks.en;

  return (
    <footer className="w-full h-fit py-10 border-t-1 border-[#5ffbfc] page-bg padding-x flex flex-col items-center gap-3">
        <div>
          <div className="w-28 h-16 sm:w-32 sm:h-20 relative">
            <Link href="/">
                <Image src="/logo.png" alt="Logo" fill className="object-contain cursor-pointer " />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 *:w-fit">
          <div>
            <nav className="flex gap-2 sm:gap-4">
              {navLinks.map((link) => {
                // I have to change 
                return(<Link className="text-sm navLinks" href={link.id} key={link.title} >{link.title}</Link>)
              })}
            </nav>
          </div>

          <div>
            <SocialMedia />
          </div>
        </div>

        <hr className="w-full my-5 border-gray-500"/>

        <p className="text-xs sm:text-sm text-gray-400 text-center sm:mt-4">© {new Date().getFullYear()} {copyrightMessage.en} </p>
    </footer>
  )
}

export default Footer;