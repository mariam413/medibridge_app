
import React, { useState, useEffect, useRef } from 'react';
import { Doctor, User, Message } from '../types';

interface ChatRoomProps {
  doctor: Doctor;
  patient: User;
  triageSummary?: string;
  onBack: () => void;
}

const ChatRoom: React.FC<ChatRoomProps> = ({ doctor, patient, triageSummary, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [showPayment, setShowPayment] = useState(patient.role === 'patient'); // Only show for patients
  const [isPaid, setIsPaid] = useState(patient.role === 'doctor'); // Doctors are "paid" by default
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (triageSummary) {
      setMessages([{
        id: 'sys-1',
        senderId: 'system',
        text: `Consultation started. ${patient.role === 'doctor' ? 'You' : 'Doctor'} has received the triage summary: "${triageSummary}"`,
        timestamp: Date.now(),
        role: 'system'
      }]);
    }
  }, [triageSummary]);

  const handleSend = () => {
    if (!inputText.trim() || (!isPaid && patient.role === 'patient')) return;
    
    const senderRole = patient.role;
    const msg: Message = {
      id: Date.now().toString(),
      senderId: patient.id,
      text: inputText,
      timestamp: Date.now(),
      role: senderRole as any
    };
    
    setMessages(prev => [...prev, msg]);
    setInputText('');

    // Simulate other side reply if user is patient
    if (patient.role === 'patient') {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          senderId: doctor.id,
          text: `Oli otya, ${patient.name}. I'm reviewing your notes now. Tell me more about your history.`,
          timestamp: Date.now(),
          role: 'doctor'
        }]);
      }, 1500);
    } else {
        // Simulate patient reply if user is doctor
        setTimeout(() => {
            setMessages(prev => [...prev, {
              id: (Date.now() + 1).toString(),
              senderId: 'mock-patient',
              text: `Webale nnyo doctor. I am feeling a bit better now that we are talking.`,
              timestamp: Date.now(),
              role: 'user'
            }]);
          }, 2000);
    }
  };

  const handleMoMoPayment = () => {
    alert("Redirecting to secure gateway...");
    setTimeout(() => {
      setIsPaid(true);
      setShowPayment(false);
    }, 1000);
  };

  const otherUser = patient.role === 'doctor' ? patient : doctor;
  const isDoctorUser = patient.role === 'doctor';

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-slate-50 relative animate-fadeIn">
      {showPayment && !isPaid && (
        <div className="absolute inset-0 z-40 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-sm rounded-3xl p-8 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 bg-yellow-400 rounded-full mx-auto flex items-center justify-center text-3xl shadow-lg">💰</div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Consultation Fee</h3>
              <p className="text-slate-500 text-sm mt-2">Pay UGX 15,000 to start your private session with {doctor.name}.</p>
            </div>
            <div className="space-y-3">
              <button 
                onClick={handleMoMoPayment}
                className="w-full bg-yellow-400 text-slate-900 py-4 rounded-2xl font-bold text-sm hover:bg-yellow-500 transition-all shadow-md shadow-yellow-100"
              >
                Pay with MTN MoMo
              </button>
              <button 
                onClick={handleMoMoPayment}
                className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold text-sm hover:bg-red-700 transition-all"
              >
                Pay with Airtel Money
              </button>
            </div>
            <button onClick={onBack} className="text-xs text-slate-400 font-bold hover:text-slate-600 uppercase tracking-widest">Cancel</button>
          </div>
        </div>
      )}

      <div className="bg-white border-b p-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBack} 
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="relative">
            <img 
                src={isDoctorUser ? `https://api.dicebear.com/7.x/initials/svg?seed=${patient.name}` : doctor.avatar} 
                className="w-10 h-10 rounded-xl object-cover border border-slate-100" 
                alt="" 
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h4 className="font-bold text-sm leading-tight">{isDoctorUser ? (patient.name || 'Patient') : doctor.name}</h4>
            <p className="text-[9px] text-green-600 font-black uppercase tracking-tighter">Connected</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="w-9 h-9 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center border hover:bg-slate-100 transition-colors">📞</button>
          <button className="w-9 h-9 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center border hover:bg-slate-100 transition-colors">📹</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5">
        {messages.map(m => (
          <div key={m.id} className={`flex ${m.role === (isDoctorUser ? 'doctor' : 'user') ? 'justify-end' : (m.role === 'system' ? 'justify-center' : 'justify-start')}`}>
             <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                m.role === (isDoctorUser ? 'doctor' : 'user') 
                    ? 'bg-emerald-600 text-white rounded-tr-none' 
                    : m.role === 'system' 
                        ? 'bg-white/80 border border-slate-100 text-slate-500 text-[10px] italic shadow-none' 
                        : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
             }`}>
              {m.text}
              <p className={`text-[8px] mt-1 ${m.role === (isDoctorUser ? 'doctor' : 'user') ? 'text-emerald-100' : 'text-slate-400'}`}>
                {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-white border-t">
        <div className="flex space-x-2">
          <input 
            type="text" 
            disabled={!isPaid && !isDoctorUser}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isPaid || isDoctorUser ? "Type your message..." : "Payment required"}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none disabled:bg-slate-100"
          />
          <button 
            onClick={handleSend}
            disabled={(!isPaid && !isDoctorUser) || !inputText.trim()}
            className="bg-emerald-600 text-white px-6 rounded-xl font-bold text-sm hover:bg-emerald-700 disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-emerald-100"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;
