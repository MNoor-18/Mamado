import Image from 'next/image';

const SkillCard = ({name, img, info}: {name: string, img: string, info: string}) => {

  const isItBgDark = (param: string) => {
    if(param.toLowerCase() === "next.js" || param.toLowerCase() === "github" ){
      return true
    }
    else {
      return false
    }
  }

  return (
    <div className="cursor-pointer flex flex-col items-center " title={info} >
      <div className={`w-12 lg:w-14 h-12 lg:h-14 p-2 relative overflow-hidden ${isItBgDark(name) ? "rounded-full" : ""}`}>
        <div className={`w-full h-full absolute inset-0 ${isItBgDark(name) ? "rounded-full bg-white border-1 border-b-none border-[#0D1117]" : ""}`} />
        <Image 
          src={img} 
          alt={name} 
          fill 
          className={`${name.toLowerCase() === "react" ? "animate-slowspin" : ""} ${isItBgDark(name) ? "object-cover border-1px border-black" : "object-contain"} `} 
        />
      </div>
      <p className="my-1 text-sm md:text-base font-semibold capitalize">
        {name}
      </p>
    </div>
  )
}

export default SkillCard;