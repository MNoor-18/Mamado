import { Navbar, Hero, AboutMe, Service, Contact, Footer } from '@/components';
import { hero, aboutMe, service, contact, copyrightMessage} from '@/constants';

export default function Home() {

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero heroData={hero} /> 
      <AboutMe aboutMeData={aboutMe} />
      <Service serviceData={service} />
      <Contact contactData={contact} />
      <Footer date={`2025`} copyright={copyrightMessage}  />
    </div>
  );
}