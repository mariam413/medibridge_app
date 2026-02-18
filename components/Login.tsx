
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp' | 'roleSelection'>('phone');
  const [role, setRole] = useState<UserRole>('patient');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 9) setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '1234' || otp.length === 4) setStep('roleSelection');
  };

  const completeLogin = (name: string) => {
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      name,
      phoneNumber,
      role
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 bg-slate-50">
      <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-xl space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">M</div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome to MediBridge</h1>
          <p className="text-slate-500 mt-2 text-sm">Affordable healthcare in your hands.</p>
        </div>

        {step === 'phone' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400">+256</span>
                <input 
                  type="tel" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-14 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="770 000 000"
                  required
                />
              </div>
            </div>
            <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-emerald-200 active:scale-95 transition-all">
              Send OTP
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Enter 4-digit OTP</label>
              <input 
                type="text" 
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-2 border rounded-xl text-center text-2xl tracking-widest focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="0000"
                required
              />
              <p className="text-xs text-center text-slate-400 mt-2">Hint: Enter 1234</p>
            </div>
            <button className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-emerald-200 active:scale-95 transition-all">
              Verify
            </button>
          </form>
        )}

        {step === 'roleSelection' && (
          <div className="space-y-4">
            <h2 className="text-center font-semibold text-slate-700">Are you a patient or a doctor?</h2>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setRole('patient')}
                className={`py-6 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${role === 'patient' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-slate-100 grayscale hover:grayscale-0'}`}
              >
                <span className="text-2xl mb-2">👤</span>
                <span className="font-medium">Patient</span>
              </button>
              <button 
                onClick={() => setRole('doctor')}
                className={`py-6 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${role === 'doctor' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-slate-100 grayscale hover:grayscale-0'}`}
              >
                <span className="text-2xl mb-2">🩺</span>
                <span className="font-medium">Doctor</span>
              </button>
            </div>
            <button 
              onClick={() => completeLogin(role === 'doctor' ? 'Dr. Prototype' : 'Guest Patient')}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold mt-4"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
