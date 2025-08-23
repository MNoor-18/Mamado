"use client";
import AchievementCard from './AchievementCard';
import { IAchievements } from '@/types';

const Achievements = ({AchievementsData}: {AchievementsData: IAchievements}) => {

  return (
    <section className="page-bg padding-x sm:pt-22">
      <h1 className="text-center title-gradient">{AchievementsData.title}</h1>
      <div className="flex flex-wrap justify-center gap-5 py-10 min-h-90 h-fit padding-x">
        {AchievementsData.theAchievements.map((Achievement, index) => (
          <AchievementCard
            key={index}
            Achievement={Achievement}
          />
        ))}
      </div>
    </section>
  )
}

export default Achievements;