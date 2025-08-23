import { IService } from '@/types';
import { Title } from '@/components';

const Service = ({ serviceData }: { serviceData: IService }) => {
  return (
    <section id="service" className="flex flex-col items-center page-bg padding-x padding-t">
      <Title theTitle={serviceData.title} />

      <div className="w-full flex items-center ">
        <div className="w-full h-fit flex flex-col md:px-32 gap-10 lg:gap-14 ">
          <div className="w-full rounded-md shadow-md lg:shadow-lg lg:rounded-lg bg-amber-950 p-4 "> 
            <h3 className="text-white text-center p-4"> 
              {serviceData.subtitle}
            </h3>
          </div>

          {/* CONTAINER OF SERVICES */}
          <div className="w-full flex flex-col items-center justify-center lg:flex-row flex-wrap gap-4 lg:justify-between">
            {serviceData.services.map((service, index) => (
              <div key={index} className="card-base p-4 h-36 w-xs text-center flex flex-col justify-center items-center gap-3 "> 
                <h4 className="text-lg text-amber-950 font-bold lg:text-xl">خدمة</h4>
                <p className="text-sm font-semibold lg:text-base">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Service;