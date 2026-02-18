
import React from 'react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  setView: (view: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, setView }) => {
  return (
    <div className="relative min-h-screen">
      {/* Disclaimer Header */}
      <div className="bg-red-600 text-white text-[10px] md:text-xs py-1 px-4 text-center font-bold">
        IN EMERGENCIES, CALL 999 IMMEDIATELY. AI TRIAGE IS INFORMATIONAL ONLY.
      </div>

      <header className="bg-white border-b px-4 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div 
          className="flex items-center space-x-2 cursor-pointer" 
          onClick={() => setView(user.role === 'doctor' ? 'doctor-dashboard' : 'home')}
        >
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <span className="font-bold text-slate-800 tracking-tight">MediBridge Uganda</span>
        </div>
        <button 
          onClick={onLogout}
          className="text-xs font-medium text-slate-500 hover:text-red-600 transition-colors"
        >
          Logout
        </button>
      </header>

      <main className="p-4">
        {children}
      </main>

      {/* Footer Disclaimer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t p-2 text-center text-[9px] text-slate-400 z-50">
        MediBridge Uganda connects patients to licensed doctors. This app complies with the Uganda Data Protection Act.
      </footer>
    </div>
  );
};

export default Layout;
