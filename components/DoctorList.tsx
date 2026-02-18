
import React from 'react';
import { Doctor, TriageResult, UrgencyLevel } from '../types';
import { MOCK_DOCTORS } from '../constants';

interface DoctorListProps {
  onSelectDoctor: (doctor: Doctor) => void;
  onBack: () => void;
  triageData: TriageResult | null;
  specialtyFilter?: string | null;
}

const DoctorList: React.FC<DoctorListProps> = ({ onSelectDoctor, onBack, triageData, specialtyFilter }) => {
  const getUrgencyStyles = (level: UrgencyLevel) => {
    switch (level) {
      case UrgencyLevel.EMERGENCY: return 'bg-red-600 text-white animate-pulse';
      case UrgencyLevel.HIGH: return 'bg-red-100 text-red-700 border-red-200';
      case UrgencyLevel.MEDIUM: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case UrgencyLevel.LOW: return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const filteredDoctors = specialtyFilter 
    ? MOCK_DOCTORS.filter(doc => doc.specialty.toLowerCase().includes(specialtyFilter.toLowerCase()))
    : MOCK_DOCTORS;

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
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
          {specialtyFilter ? `${specialtyFilter} Specialists` : 'Medical Consultation'}
        </h2>
      </div>

      {/* Assessment section only shown when coming from AI Triage or if specifically filtered */}
      {!specialtyFilter && (
        <div className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-slate-900 text-lg">Assessment Results</h3>
            {triageData && (
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-widest ${getUrgencyStyles(triageData.urgency)}`}>
                {triageData.urgency}
              </div>
            )}
          </div>

          {triageData ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">Severity Score</span>
                  <span className="text-xl font-bold text-slate-800">{triageData.severityScore}/10</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">Recommended</span>
                  <span className="text-sm font-bold text-slate-800 truncate">{triageData.specialtyRecommended}</span>
                </div>
              </div>

              {triageData.riskFactors.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {triageData.riskFactors.map((risk, i) => (
                    <span key={i} className="bg-red-50 text-red-600 text-[9px] px-2 py-0.5 rounded-md font-bold border border-red-100">
                      ⚠ {risk}
                    </span>
                  ))}
                </div>
              )}

              <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                <p className="text-xs text-blue-900 leading-relaxed font-medium">"{triageData.summary}"</p>
              </div>

              {triageData.urgency === UrgencyLevel.EMERGENCY && (
                <div className="bg-red-50 p-4 rounded-xl border-2 border-red-200 flex flex-col items-center text-center space-y-3">
                  <span className="text-2xl">🚨</span>
                  <p className="text-sm font-bold text-red-700">Potential life-threatening condition detected. Do not wait for a chat.</p>
                  <a href="tel:999" className="w-full bg-red-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-red-200 active:scale-95 transition-all">
                    CALL EMERGENCY SERVICES (999)
                  </a>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-500 italic">Complete the AI Triage for a detailed health assessment.</p>
          )}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-slate-800">
            {specialtyFilter ? `Available ${specialtyFilter}s` : 'Match with a Doctor'}
          </h4>
          <span className="text-[10px] text-slate-400">
            {specialtyFilter ? 'Uganda Medical Board Licensed' : 'Based on your assessment'}
          </span>
        </div>
        
        {filteredDoctors.length > 0 ? filteredDoctors.map((doc) => {
          const isMatch = triageData?.specialtyRecommended?.toLowerCase().includes(doc.specialty.toLowerCase().split(' ')[0]);
          return (
            <div 
              key={doc.id}
              onClick={() => doc.isAvailable && onSelectDoctor(doc)}
              className={`bg-white p-4 rounded-2xl border flex items-center space-x-4 transition-all relative ${doc.isAvailable ? 'hover:border-emerald-500 cursor-pointer shadow-sm' : 'opacity-60 cursor-not-allowed'}`}
            >
              {isMatch && !specialtyFilter && (
                <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded-full font-bold border-2 border-white shadow-sm">
                  TOP MATCH
                </div>
              )}
              <div className="relative">
                <img src={doc.avatar} className="w-14 h-14 rounded-xl object-cover" alt={doc.name} />
                {doc.isAvailable && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>}
              </div>
              <div className="flex-1">
                <h5 className="font-bold text-slate-900 leading-tight">{doc.name}</h5>
                <p className="text-xs text-slate-500">{doc.specialty} • {doc.experience}</p>
                <div className="flex items-center mt-1">
                  <span className="text-yellow-400 text-xs">★</span>
                  <span className="text-[10px] text-slate-400 ml-1">{doc.rating} • {doc.hospital}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-emerald-600 font-bold text-sm">UGX 15k</span>
                <p className="text-[9px] text-slate-400">Fixed Fee</p>
              </div>
            </div>
          );
        }) : (
          <div className="bg-slate-50 p-8 rounded-2xl text-center border-2 border-dashed border-slate-200">
            <p className="text-sm text-slate-400">No {specialtyFilter} specialists currently available online. Please try again later or consult a General Practitioner.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
