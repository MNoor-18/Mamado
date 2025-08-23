import Link from 'next/link';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { accounts } from '@/constants';

const SocialMedia = () => {

  return (
    <div className="h-full w-full overflow-hidden px-6 flex flex-wrap items-center justify-center gap-6 *:text-xl *:text-amber-700 *:hover:text-amber-600">
        <Link href={accounts.fcb}><FaFacebook /></Link>
        <Link href={accounts.ins}><FaInstagram /></Link>
        <Link href={accounts.wts}><FaWhatsapp /></Link>
        <Link href={accounts.x}><FaTwitter /></Link>
        <Link href={accounts.lin}><FaLinkedin /></Link>
    </div>
  )
}

export default SocialMedia;