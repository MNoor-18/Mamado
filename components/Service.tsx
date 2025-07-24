import Image from 'next/image';
import { ServiceData } from '@/constants';

const Service = () => {

  const services = ServiceData.services;
  const title = ServiceData.title.en;
  const subtitle = ServiceData.subtitle.en;

  return (
    <section className="lg:h-screen page-bg padding-x padding-t flex flex-col items-center">
      <h1 className="title-gradient">{title}</h1>

      <div className="flex-1 lg:h-130 flex flex-col items-center md:flex-row md:justify-between md:items-end">
        <div className="w-full h-fit sm:w-md lg:w-xl">
          <h3 className="bg-[#5ffbfc] text-black text-lg md:text-2xl font-semibold rounded-md capitalize mb-5 p-4"> 
            {subtitle}
          </h3>

          {/* CONTAINER OF SERVICES */}
          <div className="w-full flex flex-col gap-4">
            {services.map((service, index) => (
              <div key={index} className="card-base p-4 flex items-center gap-3"> 
                <div className="rounded-full w-3 md:h-4 h-3 md:w-4 border-t-1 border-r-4 border-b-1 border-l-4 border-[#5ffbfc] animate-spin duration-75 " />
                <p className="text-sm lg:text-xl font-semibold capitalize">{service.en}</p>
              </div>
            ))}
            
          </div>
        </div>

        <div className="h-60 w-60 lg:h-144 lg:w-xl relative order-first md:order-last">
          <Image 
            src="/website-creator-animate.svg" 
            alt='Website Creator' 
            fill  
            className="object-contain" 
          />
        </div>
      </div>
    </section>
  )
}

export default Service;