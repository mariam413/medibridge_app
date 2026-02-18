
import React from 'react';
import { User } from '../types';

interface PatientHomeProps {
  user: User;
  onStartAI: () => void;
  onViewDoctors: () => void;
  onViewPharmacies: () => void;
  onViewMentalHealth: () => void;
  onOpenSpecialty: (specialty: string) => void;
}

const PatientHome: React.FC<PatientHomeProps> = ({ 
  user, 
  onStartAI, 
  onViewDoctors, 
  onViewPharmacies, 
  onViewMentalHealth,
  onOpenSpecialty 
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gyebale ko, {user.name}!</h2>
          <p className="text-slate-500 text-sm">How can we help you today?</p>
        </div>
        <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
          <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} alt="avatar" />
        </div>
      </div>

      <div 
        onClick={onStartAI}
        className="bg-emerald-600 p-6 rounded-2xl text-white shadow-xl shadow-emerald-200 cursor-pointer hover:bg-emerald-700 transition-all group"
      >
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <span className="bg-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Smart Assistant</span>
            <h3 className="text-xl font-bold">Start AI Symptom Triage</h3>
            <p className="text-emerald-100 text-sm">Describe how you feel, and our AI will guide you to the right care.</p>
          </div>
          <div className="bg-white/20 p-2 rounded-lg group-hover:scale-110 transition-transform">🤖</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={onViewDoctors}
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-left flex flex-col items-center justify-center space-y-2 hover:bg-slate-50 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl">👨‍⚕️</div>
          <span className="font-semibold text-slate-800 text-sm">Chat with Doctor</span>
        </button>
        <button 
          onClick={onViewPharmacies}
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm text-left flex flex-col items-center justify-center space-y-2 hover:bg-slate-50 transition-colors"
        >
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-xl">💊</div>
          <span className="font-semibold text-slate-800 text-sm">Pharmacies</span>
        </button>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="font-bold text-lg mb-1 text-red-400">Emergency Help</h4>
          <p className="text-slate-400 text-xs mb-4">Immediate connection to ambulances & hospitals across Uganda.</p>
          <a href="tel:999" className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold text-sm inline-block shadow-lg shadow-red-900/40">Call 999 Now</a>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl rotate-12">🚑</div>
      </div>

      <div>
        <h4 className="font-bold text-slate-900 mb-4 flex items-center">
          <span className="w-1 h-5 bg-emerald-500 rounded-full mr-2"></span>
          Popular Specialties
        </h4>
        <div className="grid grid-cols-4 gap-3">
          {[
            { name: 'Kids', icon: '👶', specialty: 'Pediatrician' },
            { name: 'Eyes', icon: '👁️', specialty: 'Eye' },
            { name: 'Dental', icon: '🦷', specialty: 'Dentist' },
            { name: 'Women', icon: '👩‍⚕️', specialty: 'Gynaecologist' },
          ].map(item => (
            <button 
              key={item.name} 
              onClick={() => onOpenSpecialty(item.specialty)}
              className="flex flex-col items-center space-y-1.5 group"
            >
              <div className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:border-emerald-500 group-hover:bg-emerald-50 transition-all">
                {item.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <h4 className="font-bold text-slate-900 mb-3 flex items-center">
          <span className="w-1 h-5 bg-blue-500 rounded-full mr-2"></span>
          More Services
        </h4>
        <div className="flex space-x-3 overflow-x-auto pb-4 no-scrollbar">
          {[
            { name: 'Pharmacy', icon: '💊', action: onViewPharmacies },
            { name: 'Mental Health', icon: '🧠', action: onViewMentalHealth },
            { name: 'Lab Tests', icon: '🔬', action: () => alert('Lab tests integration coming soon!') },
            { name: 'Nutrition', icon: '🥗', action: () => alert('Nutrition coaching coming soon!') }
          ].map(item => (
            <button 
              key={item.name} 
              onClick={item.action}
              className="flex-shrink-0 bg-white px-4 py-2.5 rounded-xl border border-slate-100 text-sm font-medium text-slate-600 whitespace-nowrap flex items-center space-x-2 hover:bg-slate-50 shadow-sm"
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientHome;
