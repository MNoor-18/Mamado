import Image from 'next/image';
import { Developer } from '@/constants';


const Hero = () => {

  return (
    <section id="home" className="h-screen w-screen overflow-hidden pt-22">
        <div className="h-full w-full relative">
            {/* HERO BACKGROUND IMAGE */}
            <div className="h-full w-full absolute left-0 top-0 -z-0" >
                <Image src="/images/hero2.png" alt="DEVELOPER IMAGE" className="object-cover sm:object-contain object-left " fill />
            </div>
            {/* HERO LINER */}
            <div className="h-full w-full bg-gradient-to-l from-[#0D1117] via-[#0d1117f9] sm:via-[#0D1117] to-[rgba(13,17,23,0.85)] absolute inset-0 -z-0" />

            {/* HERO CONTAINER */}
            <div className="h-full w-full inset-0 absolute flex items-center justify-center overflow-hidden padding-x">
                <div className="w-fit h-fit text-center text-white">
                    <h1 className="hero__myName">
                        {Developer.name.en}
                    </h1>
                    <h2 className="title-gradient mb-2">
                        {Developer.generalTitle.en}
                    </h2>
                    <h3 className="text-sm sm:text-base mb-4">
                        {Developer.intro1.en}
                    </h3>
                    <h3 className="text-sm sm:text-base mb-4">
                        {Developer.intro2.en}
                    </h3>
                </div>
            </div>

            {/* BOTTOM GRADIENT */}
            <div className="h-[5%] w-full absolute bottom-0 left-0 z-0 bg-gradient-to-t from-[#0D1117] to-transparent" />
        </div>
        </section>
  )
}

export default Hero;