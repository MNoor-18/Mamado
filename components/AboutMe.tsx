import Image from 'next/image';
import { SkillCard } from '@/components';
import { AboutMeData, mySkills } from '@/constants';

const AboutMe = () => {

    const title = AboutMeData.title.en; 
    const subtitle = AboutMeData.subtitle.en; 
    const skillsTitle = AboutMeData.skillsTitle.en; 
    const description = AboutMeData.description.en; 
    const myData = AboutMeData.myData.en; 

  return (
    <section className="h-fit xl:h-screen w-screen page-bg padding-x padding-t flex flex-col items-center ">
        <h2 className="title-gradient">{title}</h2>
        <div className="w-full flex-1 flex flex-col gap-5 ">
            {/* WHO AM I */}
            <div className="h-fit lg:h-4/6 w-full flex flex-col items-center lg:items-start lg:flex-row gap-5">
                {/* MY INTRO */}
                <div className="max-lg:w-fit max-h-fit lg:flex-1 lg:h-full overflow-hidden card-base p-6 relative">
                    <div className="w-fit bg-[#1C1F26] py-0 px-1 absolute top-0 mx-12 ">
                        <h3 className="subtitle-gradient">{subtitle}</h3>
                    </div>

                    <div className="w-full h-full rounded-lg border-[#abf8f8] border-2 p-4 ">
                        {description}
                        {myData}
                    </div>
                </div>

                {/* MY PICTURE */}
                <div className="w-48 h-48 lg:w-sm lg:h-full order-first rounded-sm lg:rounded-lg border-[#abf8f8] border-2 card-base overflow-hidden relative ">
                    {/* <div className="absolute h-full w-full bg" /> */}
                    <Image src="/images/picture.png" alt="My Picture" fill className="object-cover object-top rounded-lg border-[#abf8f8] border-4" />
                </div>
            </div>

            {/* MY SKILLS */}
            <div className="h-fit lg:h-2/6 w-full card-base overflow-hidden relative p-6">
                {/* MY SKILLS TITLE */}
                <div className="w-fit bg-[#1C1F26] py-0 px-1 absolute top-0 mx-12 ">
                    <h3 className="subtitle-gradient">{skillsTitle}</h3>
                </div>

                {/* MY SKILLS CONTENT */}
                <div className="w-full h-full py-8 rounded-lg border-[#abf8f8] border-2 p-6 md:p-4 max-md:grid max-md:grid-cols-3 max-md:gap-3 md:flex md:items-center md:justify-evenly">
                    {mySkills.map((skill) => {
                        return (
                            <SkillCard key={skill.name} name={skill.name} img={skill.img} info={skill.info.en} />
                        );
                    })}
                </div>
            </div>
        </div>
      
    </section>
  )
}

export default AboutMe
