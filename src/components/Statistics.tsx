import React from 'react';
import { StatisticItem } from '../types';

interface StatisticsProps {
  statistics: StatisticItem[];
}

export const Statistics: React.FC<StatisticsProps> = ({ statistics }) => {
  return (
    <section className="bg-gradient-to-r from-violet-500 via-indigo-900 to-black py-10 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {statistics.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl font-montserrat font-black text-white mb-1 md:mb-2">
                {stat.value}
              </div>
              <div className="text-base sm:text-lg md:text-xl font-montserrat text-white opacity-90">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};