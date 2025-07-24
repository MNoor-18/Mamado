import Image from 'next/image';
import Link from 'next/link';

const PortfolioCard = ({
    imgSrc= "/images/irover.png", name = "I Rover", description = "A revolutionary app for pet owners. lkjhbgvfcdsdfghjklkjhgvfghj", link = "/"}: {
    imgSrc: string, name: string, description: string, link: string
}) => {
  
    return (
        <div className="w-68 h-54 lg:w-xs lg:h-64 card-base overflow-hidden relative rounded-sm lg:rounded-md">
            <div className="h-32 lg:h-38 w-full relative bg-white hover:top-0 group">
                <div className="transition-[0.1s] absolute z-10 w-full h-full left-0 -top-full bg-[rgba(0,0,0,0.5)] flex items-center justify-center group-hover:top-0">
                    <Link href={link} className="text-blue-500">{link}</Link>
                </div>

                <Image 
                    src={imgSrc} 
                    alt="Project Image" 
                    fill 
                    className="object-cover lg:object-contain"
                />
            </div>

            <div className="h-23 lg:h-28 w-full absolute z-20 bottom-0 left-0 card-base rounded-b-none py-1 px-2 lg:py-2 lg:px-4">
                <h4 className="text-base text-start subtitle-gradient md:text-lg">{name}</h4>
                <p className=" text-sm md:text-base text-start text-wrap">{description}</p>
            </div>
        </div>
    )
}

export default PortfolioCard;