
import React, { useState, useEffect } from 'react';
import { User, Doctor, UrgencyLevel, TriageResult, PatientRequest } from './types';
import Login from './components/Login';
import PatientHome from './components/PatientHome';
import AIChat from './components/AIChat';
import DoctorList from './components/DoctorList';
import DoctorDashboard from './components/DoctorDashboard';
import DoctorProfile from './components/DoctorProfile';
import ChatRoom from './components/ChatRoom';
import PharmacyList from './components/PharmacyList';
import MentalHealthList from './components/MentalHealthList';
import Layout from './components/Layout';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'home' | 'ai-chat' | 'doctor-list' | 'doctor-dashboard' | 'chat-room' | 'pharmacy-list' | 'mental-health-list' | 'filtered-doctor-list' | 'doctor-profile'>('home');
  const [activeDoctor, setActiveDoctor] = useState<Doctor | null>(null);
  const [activePatient, setActivePatient] = useState<Partial<User> | null>(null);
  const [triageData, setTriageData] = useState<TriageResult | null>(null);
  const [specialtyFilter, setSpecialtyFilter] = useState<string | null>(null);

  // Simple "session" management
  useEffect(() => {
    const savedUser = localStorage.getItem('mediBridgeUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('mediBridgeUser', JSON.stringify(userData));
    if (userData.role === 'doctor') {
      setView('doctor-dashboard');
    } else {
      setView('home');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('mediBridgeUser');
    setView('home');
  };

  const openSpecialty = (specialty: string) => {
    setSpecialtyFilter(specialty);
    setView('filtered-doctor-list');
  };

  const handleDoctorStartChat = (request: PatientRequest) => {
    setActivePatient({
      id: request.id,
      name: request.name,
      phoneNumber: request.phoneNumber,
      role: 'patient'
    });
    setTriageData({
      urgency: request.urgency,
      summary: request.triageSummary,
      specialtyRecommended: 'General',
      severityScore: request.severityScore,
      riskFactors: request.riskFactors
    });
    setView('chat-room');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout user={user} onLogout={handleLogout} setView={setView}>
      <div className="max-w-md mx-auto min-h-screen pb-20">
        {view === 'home' && user.role === 'patient' && (
          <PatientHome 
            user={user} 
            onStartAI={() => setView('ai-chat')} 
            onViewDoctors={() => setView('doctor-list')}
            onViewPharmacies={() => setView('pharmacy-list')}
            onViewMentalHealth={() => setView('mental-health-list')}
            onOpenSpecialty={openSpecialty}
          />
        )}
        {view === 'ai-chat' && (
          <AIChat 
            onBack={() => setView('home')}
            onTriageComplete={(data) => {
              setTriageData(data);
              setView('doctor-list');
            }} 
          />
        )}
        {(view === 'doctor-list' || view === 'filtered-doctor-list') && (
          <DoctorList 
            triageData={triageData}
            specialtyFilter={specialtyFilter}
            onBack={() => {
              setSpecialtyFilter(null);
              setView('home');
            }}
            onSelectDoctor={(doc) => {
              setActiveDoctor(doc);
              setActivePatient(user); // If user is patient
              setView('chat-room');
            }}
          />
        )}
        {view === 'pharmacy-list' && (
          <PharmacyList onBack={() => setView('home')} />
        )}
        {view === 'mental-health-list' && (
          <MentalHealthList onBack={() => setView('home')} />
        )}
        {view === 'chat-room' && (activeDoctor || user.role === 'doctor') && (
          <ChatRoom 
            doctor={user.role === 'doctor' ? (user as Doctor) : activeDoctor!} 
            patient={(user.role === 'doctor' ? activePatient : user) as User}
            triageSummary={triageData?.summary}
            onBack={() => {
              if (user.role === 'doctor') {
                setView('doctor-dashboard');
              } else if (specialtyFilter) {
                setView('filtered-doctor-list');
              } else {
                setView('doctor-list');
              }
            }} 
          />
        )}
        {view === 'doctor-dashboard' && user.role === 'doctor' && (
          <DoctorDashboard 
            doctor={user as any} 
            onStartChat={handleDoctorStartChat}
            onViewProfile={() => setView('doctor-profile')}
          />
        )}
        {view === 'doctor-profile' && user.role === 'doctor' && (
          <DoctorProfile 
            doctor={user as any} 
            onBack={() => setView('doctor-dashboard')}
          />
        )}
      </div>
    </Layout>
  );
};

export default App;
