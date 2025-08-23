import Image from 'next/image';
import { IAchievement } from "@/types";

const AchievementCard = ({ Achievement }: {Achievement: IAchievement}) => {
  
    return (
        <div className="relative overflow-hidden rounded-sm w-68 h-54 lg:w-xs lg:h-64 card-base lg:rounded-md">
            <div className="relative w-full h-32 bg-white lg:h-38 hover:top-0 group">
                <Image 
                    src={Achievement.imageSRC} 
                    alt="Project Image" 
                    fill 
                    className="object-cover lg:object-contain"
                />
            </div>

            <div className={`h-23 lg:h-28 w-full absolute z-20 bottom-0 left-0 card-base rounded-b-none py-1 px-2 lg:py-2 lg:px-4`}>
                <h4 className="text-base subtitle-gradient md:text-lg">{Achievement.title}</h4>
                <p className="text-sm md:text-base text-start text-wrap">{Achievement.description}</p>
            </div>
        </div>
    )
}

export default AchievementCard;