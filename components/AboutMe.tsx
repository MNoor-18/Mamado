import Image from 'next/image';
import { IAboutMe } from '@/types';
import { Title } from '@/components';

const AboutMe = ({aboutMeData}: {aboutMeData: IAboutMe }) => {


    return (
        <section id="me" className="flex flex-col items-center w-screen min-h-screen h-fit page-bg padding-x padding-t ">
            <Title theTitle={aboutMeData.title}/>
            <div className="flex flex-col flex-1 w-full gap-5 md:px-32 md:gap-12">
                {/* MY PICTURE */}
                <div className="flex items-center justify-center w-full h-2/6">
                    <div className="relative overflow-hidden border-4 rounded-full shadow-lg w-46 h-46 md:h-50 md:w-50 border-amber-900 ">
                        <Image src="/images/picture.png" alt="My Picture" fill className="object-cover object-top" />
                    </div>
                </div>

                <div dir="rtl" className="flex flex-col items-center w-full p-6 font-semibold bg-white rounded-lg shadow-md md:shadow-xl md:rounded-2xl h-fit min-h-4/6 lg:items-start lg:flex-row text-neutral-800">
                    <p>
                        {aboutMeData.intro}
                    </p>
                </div>
            </div>  
        </section>
    )
}

export default AboutMe;