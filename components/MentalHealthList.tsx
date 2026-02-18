
import React from 'react';
import { MOCK_MENTAL_HEALTH } from '../constants';

interface MentalHealthListProps {
  onBack: () => void;
}

const MentalHealthList: React.FC<MentalHealthListProps> = ({ onBack }) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center space-x-3 mb-2">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-200 bg-slate-100 rounded-xl transition-colors text-slate-600 shadow-sm"
          aria-label="Go back"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Mental Health Support</h2>
      </div>

      <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-1">You are not alone.</h3>
          <p className="text-indigo-100 text-xs">Safe, private, and professional counseling is just a click away.</p>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-20 text-5xl">🧘‍♀️</div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-slate-800">Specialists Available</h4>
          <span className="text-[10px] text-slate-400">Strictly confidential</span>
        </div>

        {MOCK_MENTAL_HEALTH.map((mh) => (
          <div 
            key={mh.id}
            className={`bg-white p-4 rounded-2xl border flex flex-col space-y-4 transition-all relative ${mh.isAvailable ? 'hover:border-indigo-500 cursor-pointer shadow-sm' : 'opacity-60 grayscale'}`}
          >
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img src={mh.avatar} className="w-14 h-14 rounded-full bg-indigo-50 border border-indigo-100" alt={mh.name} />
                {mh.isAvailable && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-slate-900 leading-tight">{mh.name}</h5>
                  <div className="flex items-center bg-indigo-50 px-2 py-0.5 rounded-md">
                    <span className="text-indigo-600 text-[10px] font-bold">{mh.type}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500">{mh.specialty} • {mh.experience}</p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-400 text-xs">★</span>
                  <span className="text-[10px] text-slate-400 ml-1">{mh.rating} Rating</span>
                </div>
              </div>
            </div>
            
            <p className="text-xs text-slate-600 leading-relaxed italic">"{mh.bio}"</p>

            <div className="pt-2 flex space-x-2">
              <button 
                onClick={() => mh.isAvailable && alert(`Booking session with ${mh.name}...`)}
                className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-sm"
              >
                Schedule Private Session
              </button>
              <button className="px-4 py-2.5 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
                Bio
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-100 p-5 rounded-2xl space-y-3">
        <h4 className="font-bold text-slate-800 text-sm">Self-Help Resources</h4>
        <div className="grid grid-cols-1 gap-2">
          {[
            { title: 'Breathing Exercises', icon: '💨' },
            { title: 'Stress Management Tips', icon: '📑' },
            { title: 'Local Support Groups', icon: '🤝' }
          ].map(resource => (
            <button key={resource.title} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 text-left hover:border-indigo-300 transition-all">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{resource.icon}</span>
                <span className="text-xs font-medium text-slate-700">{resource.title}</span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MentalHealthList;
