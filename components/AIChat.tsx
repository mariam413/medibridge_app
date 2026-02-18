
import React, { useState, useRef, useEffect } from 'react';
import { Message, TriageResult, UrgencyLevel } from '../types';
import { getTriageResponse, analyzeTriage } from '../services/geminiService';

interface AIChatProps {
  onTriageComplete: (data: TriageResult) => void;
  onBack: () => void;
}

const AIChat: React.FC<AIChatProps> = ({ onTriageComplete, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: 'ai',
      text: 'Oli otya! I am your AI Symptom Assistant. I am not a doctor. This is not medical advice. How can I help you today?',
      timestamp: Date.now(),
      role: 'model'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const triggerAnalysis = async (currentMessages: Message[]) => {
    setIsAnalyzing(true);
    const fullConvo = currentMessages.map(m => `${m.role}: ${m.text}`).join('\n');
    const analysis = await analyzeTriage(fullConvo);
    if (analysis) {
      onTriageComplete(analysis);
    }
    setIsAnalyzing(false);
  };

  const handleSend = async () => {
    if (!inputText.trim() || isTyping || isAnalyzing) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      senderId: 'user',
      text: inputText,
      timestamp: Date.now(),
      role: 'user'
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputText('');
    setIsTyping(true);

    try {
      const history = newMessages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model' as any,
        parts: [{ text: m.text }]
      }));

      const responseText = await getTriageResponse(history);
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        senderId: 'ai',
        text: responseText || 'I am sorry, I am having trouble connecting. Please try again.',
        timestamp: Date.now(),
        role: 'model'
      };

      const finalMessages = [...newMessages, aiMsg];
      setMessages(finalMessages);
      
      // Heuristic: Trigger analysis if user mentions emergency keywords or after 6 turns
      const emergencyKeywords = ['chest pain', 'cannot breathe', 'bleeding', 'unconscious', 'seizure'];
      const textLower = inputText.toLowerCase();
      const isEmergencyPotential = emergencyKeywords.some(k => textLower.includes(k));

      if (isEmergencyPotential || finalMessages.length >= 10) {
        await triggerAnalysis(finalMessages);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm border overflow-hidden animate-fadeIn">
      <div className="p-4 bg-emerald-50 border-b flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBack}
            className="p-1 hover:bg-emerald-100 rounded-full transition-colors text-emerald-600"
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="w-9 h-9 bg-emerald-600 rounded-full flex items-center justify-center text-white text-sm">🤖</div>
          <div>
            <h3 className="font-bold text-emerald-900 text-sm">AI Triage Assistant</h3>
            <p className="text-[10px] text-emerald-700">Informational triage support</p>
          </div>
        </div>
        {messages.length > 4 && (
          <button 
            onClick={() => triggerAnalysis(messages)}
            className="text-[10px] bg-white border border-emerald-200 text-emerald-700 px-2 py-1 rounded-lg font-bold hover:bg-emerald-100 transition-colors"
          >
            Finish Triage
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 px-4 py-2 rounded-2xl text-xs text-slate-400 flex items-center space-x-2">
              <span className="animate-pulse">Assistant is thinking...</span>
            </div>
          </div>
        )}
        {isAnalyzing && (
          <div className="flex justify-center p-4">
            <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold animate-pulse flex items-center space-x-2">
              <span>Calculating urgency & preparing summary...</span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-slate-50 border-t">
        <div className="flex space-x-2">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe your symptoms..."
            className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            disabled={isAnalyzing}
          />
          <button 
            onClick={handleSend}
            disabled={isTyping || isAnalyzing}
            className="bg-emerald-600 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-emerald-700 active:scale-90 transition-all disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
