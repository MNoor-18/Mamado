import { PortfolioData } from '@/constants';
import PortfolioCard from './PortfolioCard';

const Portfolio = () => {

  return (
    <section className="page-bg padding-x sm:pt-22">
      <h1 className="title-gradient text-center">{PortfolioData.title.en}</h1>

      <div className="min-h-90 h-fit padding-x py-10 flex flex-wrap justify-center gap-5">
        {PortfolioData.projects.map((project, index) => (
          <PortfolioCard
            key={index}
            imgSrc={project.imgSrc}
            name={project.name.en}
            description={project.description.en}
            link={project.link}
          />
        ))}

      </div>
    </section>
  )
}

export default Portfolio;