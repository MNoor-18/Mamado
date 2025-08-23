import Image from 'next/image';
import { IAboutMe } from '@/types';
import { Title } from '@/components';

const AboutMe = ({aboutMeData}: {aboutMeData: IAboutMe }) => {


    return (
        <section id="me" className="flex flex-col items-center w-screen h-fit min-h-screen page-bg padding-x padding-t ">
            <Title theTitle={aboutMeData.title}/>
            <div className="flex flex-col flex-1 w-full md:px-32 gap-5 md:gap-12">
                {/* MY PICTURE */}
                <div className="flex items-center justify-center w-full h-2/6">
                    <div className="relative overflow-hidden border-4 rounded-full shadow-lg w-46 h-46 md:h-50 md:w-50 border-amber-900 ">
                        <Image src="/images/picture.png" alt="My Picture" fill className="object-cover object-top" />
                    </div>
                </div>

                <div className="flex flex-col items-center w-full p-6 bg-white rounded-lg shadow-md md:shadow-xl md:rounded-2xl h-fit min-h-4/6 lg:items-start lg:flex-row font-semibold text-neutral-800">
                    <p>
                        lorajkfd;;d jafalj fkalkfkjdaklsfjlkasdjflsaldkfjkfjlasdjflkjsalkdfj fj alksd dsfjalkfljasdl fas f lkadf j adslfkjkldfjkladfhlasjLK faljlkfja  fadsjflkajf sf faijfkla
                    </p>
                </div>
            </div>  
        </section>
    )
}

export default AboutMe;