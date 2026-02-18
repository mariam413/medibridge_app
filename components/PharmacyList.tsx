
import React, { useState } from 'react';
import { MOCK_PHARMACIES, MOCK_MEDICINES } from '../constants';
import { Pharmacy, Medicine } from '../types';

interface PharmacyListProps {
  onBack: () => void;
}

const PharmacyList: React.FC<PharmacyListProps> = ({ onBack }) => {
  const [activePharmacy, setActivePharmacy] = useState<Pharmacy | null>(null);
  const [cart, setCart] = useState<{ medicine: Medicine; quantity: number }[]>([]);
  const [orderStep, setOrderStep] = useState<'list' | 'browsing' | 'payment' | 'success' | 'tracking'>('list');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'MTN' | 'Airtel' | null>(null);

  const totalAmount = cart.reduce((sum, item) => sum + item.medicine.price * item.quantity, 0);

  const handleStartOrder = (pharma: Pharmacy) => {
    setActivePharmacy(pharma);
    setOrderStep('browsing');
    setCart([]);
  };

  const addToCart = (med: Medicine) => {
    setCart(prev => {
      const existing = prev.find(item => item.medicine.id === med.id);
      if (existing) {
        return prev.map(item => 
          item.medicine.id === med.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { medicine: med, quantity: 1 }];
    });
  };

  const handlePayment = (provider: 'MTN' | 'Airtel') => {
    setPaymentMethod(provider);
    setIsProcessingPayment(true);
    // Simulate Mobile Money Push Notification Delay
    setTimeout(() => {
      setIsProcessingPayment(false);
      setOrderStep('success');
    }, 3000);
  };

  if (orderStep === 'tracking' && activePharmacy) {
    return (
      <div className="space-y-6 animate-fadeIn p-2">
        <div className="bg-white p-6 rounded-3xl border shadow-xl text-center space-y-6">
          <div className="relative w-24 h-24 mx-auto">
            <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-25"></div>
            <div className="relative bg-emerald-600 w-full h-full rounded-full flex items-center justify-center text-4xl shadow-inner">🚚</div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Order Out for Delivery</h2>
            <p className="text-slate-500 text-sm mt-1">From {activePharmacy.name}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-3 text-left">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Estimated Arrival</span>
              <span className="text-emerald-600 font-bold uppercase tracking-wider">25-35 Mins</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-2/3 rounded-full"></div>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight italic">
              "Your rider, Musa, is currently picking up your package from {activePharmacy.location}."
            </p>
          </div>
          <button 
            onClick={onBack}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (orderStep === 'success') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-8 animate-fadeIn">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-5xl relative">
            <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-20"></div>
            ✅
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900">Payment Successful!</h2>
          <p className="text-slate-500">Your transaction has been confirmed by {paymentMethod} Mobile Money.</p>
        </div>
        <div className="w-full bg-white p-6 rounded-3xl border shadow-sm space-y-4">
           <div className="flex justify-between text-sm">
              <span className="text-slate-400">Amount Paid</span>
              <span className="font-bold text-slate-900">UGX {(totalAmount + 5000).toLocaleString()}</span>
           </div>
           <div className="flex justify-between text-sm">
              <span className="text-slate-400">Order ID</span>
              <span className="font-mono text-xs text-slate-600">MB-{Math.floor(Math.random() * 90000) + 10000}</span>
           </div>
        </div>
        <button 
          onClick={() => setOrderStep('tracking')}
          className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
        >
          Track Delivery
        </button>
      </div>
    );
  }

  if (orderStep === 'payment') {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div className="flex items-center space-x-3">
          <button onClick={() => setOrderStep('browsing')} className="p-2 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
             </svg>
          </button>
          <h2 className="text-xl font-bold">Secure Checkout</h2>
        </div>

        <div className="bg-white p-5 rounded-3xl border shadow-sm space-y-4 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-8 -mt-8 opacity-40"></div>
           <h3 className="font-bold text-slate-400 text-[10px] uppercase tracking-wider relative z-10">Order Summary</h3>
           <div className="space-y-2 relative z-10">
              {cart.map(item => (
                <div key={item.medicine.id} className="flex justify-between items-center text-sm">
                    <span className="text-slate-700 font-medium">{item.medicine.name} <span className="text-slate-400 text-xs ml-1">x{item.quantity}</span></span>
                    <span className="font-bold text-slate-900">UGX {(item.medicine.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between items-center text-sm text-slate-500 pt-1">
                 <span>Delivery Fee</span>
                 <span className="font-bold">UGX 5,000</span>
              </div>
           </div>
           <div className="border-t pt-3 flex justify-between items-center relative z-10">
              <span className="font-bold text-slate-900">Grand Total</span>
              <span className="text-xl font-black text-emerald-600">UGX {(totalAmount + 5000).toLocaleString()}</span>
           </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 px-1 uppercase tracking-widest">Select Payment Method</p>
          <button 
            onClick={() => handlePayment('MTN')}
            disabled={isProcessingPayment}
            className="group w-full bg-[#FFCC00] p-5 rounded-3xl flex items-center justify-between hover:bg-[#FFD633] transition-all disabled:opacity-50 shadow-md active:scale-[0.98]"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-[#FFCC00] text-sm shadow-inner">MTN</div>
              <div className="text-left">
                <span className="font-black text-slate-900 block">MTN MoMo</span>
                <span className="text-[10px] text-slate-700 font-medium uppercase">Instant Confirmation</span>
              </div>
            </div>
            <div className="bg-white/30 p-2 rounded-full group-hover:bg-white/50 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
            </div>
          </button>
          
          <button 
            onClick={() => handlePayment('Airtel')}
            disabled={isProcessingPayment}
            className="group w-full bg-[#E31D2D] p-5 rounded-3xl flex items-center justify-between hover:bg-[#F32D3D] transition-all disabled:opacity-50 shadow-md active:scale-[0.98]"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center font-black text-[#E31D2D] text-xs shadow-inner">AIRTEL</div>
              <div className="text-left">
                <span className="font-black text-white block">Airtel Money</span>
                <span className="text-[10px] text-white/70 font-medium uppercase">Secured by Airtel</span>
              </div>
            </div>
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-white/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
            </div>
          </button>
        </div>

        {isProcessingPayment && (
          <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-[100] flex flex-col items-center justify-center text-center p-8">
            <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-3xl">📱</div>
            </div>
            <h4 className="text-2xl font-black text-white mb-2 tracking-tight">Waiting for PIN...</h4>
            <p className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-4">Check your phone now</p>
            <div className="max-w-xs bg-white/10 p-6 rounded-3xl border border-white/10 space-y-3">
                <p className="text-slate-300 text-xs leading-relaxed">
                   A prompt has been sent to your {paymentMethod} number. Please enter your secret PIN to authorize the payment of <span className="text-white font-bold">UGX {(totalAmount+5000).toLocaleString()}</span>.
                </p>
            </div>
            <div className="mt-8 flex items-center space-x-2 text-slate-500 text-[10px] font-bold uppercase tracking-tighter">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span>Securing transaction with 256-bit encryption</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (orderStep === 'browsing' && activePharmacy) {
    return (
      <div className="space-y-6 animate-fadeIn pb-24">
        <div className="flex items-center justify-between sticky top-14 bg-slate-50 z-20 py-2 border-b">
          <div className="flex items-center space-x-3">
            <button onClick={() => setOrderStep('list')} className="p-2 bg-white rounded-xl shadow-sm hover:bg-slate-100 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
               </svg>
            </button>
            <div>
                <h2 className="text-lg font-bold truncate max-w-[180px] text-slate-900">{activePharmacy.name}</h2>
                <p className="text-[10px] text-slate-500 font-medium">{activePharmacy.location}</p>
            </div>
          </div>
          {cart.length > 0 && (
            <button 
              onClick={() => setOrderStep('payment')}
              className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
            >
              Checkout (UGX {totalAmount.toLocaleString()})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3">
          {MOCK_MEDICINES.map(med => (
            <div key={med.id} className="bg-white p-4 rounded-3xl border flex items-center justify-between group hover:border-emerald-500 hover:shadow-md transition-all">
              <div className="flex-1 pr-4">
                <div className="flex items-center space-x-2">
                   <h4 className="font-bold text-slate-900 text-sm">{med.name}</h4>
                   {med.requiresPrescription && <span className="bg-red-50 text-red-600 text-[8px] px-1.5 py-0.5 rounded-lg font-bold uppercase border border-red-100">Rx Required</span>}
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{med.description}</p>
                <p className="text-sm font-black text-emerald-600 mt-2">UGX {med.price.toLocaleString()}</p>
              </div>
              <button 
                onClick={() => addToCart(med)}
                className="w-12 h-12 bg-slate-50 text-emerald-600 rounded-2xl flex items-center justify-center font-bold text-2xl hover:bg-emerald-600 hover:text-white transition-all border border-slate-100"
              >
                +
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="fixed bottom-12 left-0 right-0 p-4 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent z-30">
             <div className="max-w-md mx-auto bg-slate-900 text-white p-5 rounded-3xl flex justify-between items-center shadow-2xl animate-fadeIn">
                <div className="flex items-center space-x-4">
                   <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-xl">🛒</div>
                   <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{cart.length} item{cart.length > 1 ? 's' : ''}</p>
                      <p className="text-lg font-black tracking-tight">UGX {totalAmount.toLocaleString()}</p>
                   </div>
                </div>
                <button 
                  onClick={() => setOrderStep('payment')}
                  className="bg-emerald-500 px-8 py-3 rounded-2xl font-black text-sm hover:bg-emerald-400 active:scale-95 transition-all shadow-lg shadow-emerald-900/20"
                >
                  Confirm Order
                </button>
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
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
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Nearby Pharmacies</h2>
      </div>

      <div className="space-y-4">
        {MOCK_PHARMACIES.map((pharma) => (
          <div 
            key={pharma.id}
            className="bg-white rounded-3xl border overflow-hidden shadow-sm hover:border-emerald-500 transition-all group"
          >
            <div className="h-40 w-full relative overflow-hidden">
              <img src={pharma.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={pharma.name} />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-xl text-[10px] font-bold border backdrop-blur-md shadow-sm ${pharma.isOpen ? 'bg-emerald-100/90 text-emerald-700 border-emerald-200' : 'bg-red-100/90 text-red-700 border-red-200'}`}>
                  {pharma.isOpen ? '● OPEN' : '● CLOSED'}
                </span>
              </div>
            </div>
            
            <div className="p-5 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-black text-slate-900 text-lg tracking-tight">{pharma.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center mt-1 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {pharma.location}
                  </p>
                </div>
                <div className="flex items-center bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-100">
                  <span className="text-yellow-400 text-xs mr-1">★</span>
                  <span className="text-xs font-black text-slate-700">{pharma.rating}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {pharma.services.map((service, i) => (
                  <span key={i} className="bg-slate-100 text-slate-500 text-[10px] px-3 py-1 rounded-lg font-bold uppercase tracking-tighter">
                    {service}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex space-x-3">
                <button 
                  onClick={() => pharma.isOpen && handleStartOrder(pharma)}
                  className={`flex-[2] py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${pharma.isOpen ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-100 active:scale-95' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                >
                  Order Medicines
                </button>
                {pharma.deliveryAvailable && (
                  <div className="flex-[1] flex items-center justify-center bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
                    <div className="text-center">
                        <p className="text-[10px] font-black uppercase tracking-tighter leading-none">🚚 Fast</p>
                        <p className="text-[8px] font-medium leading-none mt-0.5">Delivery</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 p-6 rounded-3xl text-white flex items-start space-x-4 shadow-xl shadow-slate-200">
        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-xl shrink-0">📜</div>
        <div>
          <h4 className="font-black text-sm uppercase tracking-wider text-emerald-400">Prescription Policy</h4>
          <p className="text-xs text-slate-400 leading-relaxed mt-1">
             Medicines marked with <span className="text-red-400 font-bold">Rx Required</span> will only be released upon verification of a valid doctor's prescription. You can get one via our AI triage or direct doctor chat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PharmacyList;
