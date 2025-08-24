import { IHero } from '@/types';

const Hero = ({ heroData }: { heroData: IHero }) => {

    return (
        <section id="home" className="w-screen h-screen overflow-hidden pt-22">
            <div className="flex items-center justify-center w-full h-full overflow-hidden padding-x">
                <div className="text-center text-white w-fit h-fit">
                    <h1 className="hero__big-title">
                        {heroData.title}
                    </h1>
                    <h2 className="mb-2 hero__subtitle">
                        {heroData.subtitle}
                    </h2>
                    <h3 className="mb-4 text-lg font-semibold text-neutral-700 sm:text-base lg:text-2xl">
                        {heroData.subtitle}
                    </h3>
                </div>
            </div>
        </section>
    )
}

export default Hero;