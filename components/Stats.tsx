import React from 'react';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="py-16 bg-blue-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-x divide-blue-500/50">
          {STATS.map((stat, idx) => (
            <div key={idx} className="p-4">
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                {stat.value}<span className="text-blue-200">{stat.suffix}</span>
              </div>
              <div className="text-blue-100 font-medium uppercase tracking-wide text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;