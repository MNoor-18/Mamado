import Link from 'next/link';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { SocialMediaLinks } from "@/constants"


const SocialMedia = () => {
    const {fcb, ins, wts, x, lin} = SocialMediaLinks

  return (
    <div className="h-full w-full overflow-hidden px-6 flex flex-wrap items-center justify-center gap-6 *:text-xl *:text-[#5ffbfc] *:hover:text-[#abf8f8]">
        <Link href={fcb}><FaFacebook /></Link>
        <Link href={ins}><FaInstagram /></Link>
        <Link href={wts}><FaWhatsapp /></Link>
        <Link href={x}><FaTwitter /></Link>
        <Link href={lin}><FaLinkedin /></Link>
    </div>
  )
}

export default SocialMedia;