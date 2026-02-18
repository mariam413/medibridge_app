
import React, { useState } from 'react';
import { Doctor, PatientRequest, Consultation, UrgencyLevel } from '../types';

interface DoctorDashboardProps {
  doctor: Doctor;
  onStartChat: (request: PatientRequest) => void;
  onViewProfile: () => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ doctor, onStartChat, onViewProfile }) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'consultations' | 'earnings'>('requests');
  const [selectedPatient, setSelectedPatient] = useState<PatientRequest | null>(null);

  const pendingRequests: PatientRequest[] = [
    { 
      id: 'p1', 
      name: 'Kabale Moses', 
      phoneNumber: '+256701234567',
      urgency: UrgencyLevel.HIGH, 
      symptoms: 'Severe abdominal pain, vomiting', 
      time: '2m ago',
      severityScore: 8,
      triageSummary: 'Patient presents with acute abdominal pain and persistent vomiting over the last 6 hours.',
      riskFactors: ['Dehydration', 'Potential appendicitis']
    },
    { 
      id: 'p2', 
      name: 'Nassolo Joy', 
      phoneNumber: '+256707654321',
      urgency: UrgencyLevel.MEDIUM, 
      symptoms: 'Persistent dry cough, fever 38C', 
      time: '10m ago',
      severityScore: 5,
      triageSummary: 'Patient reports persistent cough for 3 days with low-grade fever.',
      riskFactors: ['Fever']
    },
  ];

  const consultations: Consultation[] = [
    { id: 'c1', patientName: 'Atwine Brian', date: 'Today, 10:30 AM', fee: 15000, status: 'Completed' },
    { id: 'c2', patientName: 'Namatovu Sarah', date: 'Today, 09:15 AM', fee: 15000, status: 'Completed' },
    { id: 'c3', patientName: 'Okello John', date: 'Yesterday', fee: 15000, status: 'Completed' },
  ];

  const totalEarnings = consultations.reduce((sum, c) => sum + c.fee, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Card */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border overflow-hidden relative">
        <div className="flex flex-col space-y-4 relative z-10">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl overflow-hidden border-2 border-emerald-500/20">
              <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${doctor.name}`} className="w-full h-full" alt="" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-900">{doctor.name}</h2>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{doctor.specialty || 'Medical Professional'}</p>
              <div className="flex items-center mt-1">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                <span className="text-[10px] text-green-600 font-bold">ACTIVE & READY</span>
              </div>
            </div>
          </div>
          <button 
            onClick={onViewProfile}
            className="w-full bg-slate-50 border border-slate-200 text-slate-600 py-2 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all flex items-center justify-center space-x-2"
          >
            <span>View / Edit My Profile</span>
            <span>➔</span>
          </button>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-5 text-8xl -mr-4 -mt-4 pointer-events-none">🩺</div>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl">
        <button 
          onClick={() => setActiveTab('requests')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'requests' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Requests ({pendingRequests.length})
        </button>
        <button 
          onClick={() => setActiveTab('consultations')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'consultations' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Consultations
        </button>
        <button 
          onClick={() => setActiveTab('earnings')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${activeTab === 'earnings' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Earnings
        </button>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'requests' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-bold text-slate-800 text-sm">Incoming Triage</h3>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full animate-pulse">Live</span>
            </div>
            {pendingRequests.map(req => (
              <div key={req.id} className="bg-white border p-5 rounded-3xl hover:border-emerald-500 transition-all shadow-sm group">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-lg">👤</div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{req.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">{req.time}</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest ${req.urgency === UrgencyLevel.HIGH ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'}`}>
                    {req.urgency}
                  </span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl mb-4 border border-slate-100 italic">
                  <p className="text-xs text-slate-600 line-clamp-2">"{req.symptoms}"</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => onStartChat(req)}
                    className="flex-1 bg-emerald-600 text-white py-3 rounded-2xl text-xs font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all"
                  >
                    Accept Chat
                  </button>
                  <button 
                    onClick={() => setSelectedPatient(req)}
                    className="flex-1 bg-white border border-slate-200 text-slate-600 py-3 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'consultations' && (
          <div className="space-y-3">
            <h3 className="font-bold text-slate-800 text-sm px-1 mb-4">Recent Sessions</h3>
            {consultations.map(con => (
              <div key={con.id} className="bg-white p-4 rounded-2xl border flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-lg">📁</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{con.patientName}</h4>
                    <p className="text-[10px] text-slate-400">{con.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-900">UGX {con.fee.toLocaleString()}</p>
                  <span className="text-[9px] font-bold text-emerald-600 uppercase">Completed</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <div className="bg-amber-500 p-6 rounded-3xl text-white shadow-lg shadow-amber-200 overflow-hidden relative">
              <div className="relative z-10">
                <p className="text-amber-100 text-[10px] font-bold uppercase tracking-widest mb-1">Total Balance</p>
                <h3 className="text-3xl font-black">UGX {totalEarnings.toLocaleString()}</h3>
                <div className="mt-4 flex space-x-2">
                  <button className="bg-white/20 px-4 py-1.5 rounded-lg text-[10px] font-bold hover:bg-white/30">Withdraw to MoMo</button>
                  <button className="bg-white/20 px-4 py-1.5 rounded-lg text-[10px] font-bold hover:bg-white/30">Analytics</button>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl">💸</div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 text-sm px-1">Earnings History</h4>
              <div className="bg-white rounded-3xl border divide-y overflow-hidden">
                {consultations.map(con => (
                  <div key={con.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{con.patientName}</p>
                      <p className="text-[10px] text-slate-400">{con.date}</p>
                    </div>
                    <p className="text-xs font-bold text-emerald-600">+UGX {con.fee.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Patient Profile Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-[60] bg-slate-900/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-2xl">👤</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{selectedPatient.name}</h3>
                  <p className="text-slate-500 text-sm">{selectedPatient.phoneNumber}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedPatient(null)}
                className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Urgency</p>
                <span className={`text-xs font-bold ${selectedPatient.urgency === UrgencyLevel.HIGH ? 'text-red-600' : 'text-yellow-600'}`}>
                  {selectedPatient.urgency}
                </span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Severity Score</p>
                <span className="text-xs font-bold text-slate-900">{selectedPatient.severityScore}/10</span>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Triage Summary</h4>
              <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                <p className="text-xs text-emerald-900 leading-relaxed italic">"{selectedPatient.triageSummary}"</p>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-2">Risk Factors Identified</h4>
              <div className="flex flex-wrap gap-2">
                {selectedPatient.riskFactors.map((risk, i) => (
                  <span key={i} className="bg-red-50 text-red-600 text-[10px] px-3 py-1 rounded-full font-bold border border-red-100">
                    ⚠ {risk}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex space-x-3">
              <button 
                onClick={() => {
                  onStartChat(selectedPatient);
                  setSelectedPatient(null);
                }}
                className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-bold text-sm shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
              >
                Accept and Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
