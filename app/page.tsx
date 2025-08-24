import { Navbar, Hero, AboutMe, Achievements, Service, Contact, Footer } from '@/components';
import { hero, aboutMe, service, achievements, contact, copyrightMessage} from '@/constants';

export default function Home() {

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero heroData={hero} /> 
      <AboutMe aboutMeData={aboutMe} />
      <Achievements AchievementsData={achievements} />
      <Service serviceData={service} />
      <Contact contactData={contact} />
      <Footer date={`2025`} copyright={copyrightMessage}  />
    </div>
  );
}