import React, { useState } from 'react';
import { COURSES } from '../constants';
import { Clock, Tag } from 'lucide-react';
import { Course } from '../types';

interface CoursesProps {
  onOpenModal: (modal: string) => void;
}

const Courses: React.FC<CoursesProps> = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<'japanese' | 'ssw' | 'jobready'>('japanese');

  const tabs = [
    { id: 'japanese', label: 'Japanese Language' },
    { id: 'ssw', label: 'SSW Skill Tests' },
    { id: 'jobready', label: 'Job-Ready Programs' }
  ];

  return (
    <section id="courses" className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Our Programs</h2>
          <p className="text-slate-600 mt-2">Tailored curriculum for every aspiration</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                  : 'bg-white text-slate-600 hover:bg-blue-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES[activeTab].map((course: Course) => (
            <div key={course.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                  {course.level}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
              <p className="text-slate-500 text-sm mb-6 h-10 line-clamp-2">{course.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-6 mt-auto">
                <div className="flex items-center gap-1">
                  <Clock size={16} /> {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Tag size={16} /> {course.tags[0]}
                </div>
              </div>

              <button 
                onClick={() => onOpenModal('course-details')}
                className="w-full py-2.5 border border-slate-200 rounded-lg text-slate-700 font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;