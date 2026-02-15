
import React, { useState } from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

const BookingModal = ({ hospital, onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleConfirm = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  return html`
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#061138]/90 backdrop-blur-md" onClick=${onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-[40px] overflow-hidden shadow-2xl animate-in">
        <div className="bg-[#061138] p-10 text-white flex justify-between items-center">
          <div>
             <h3 className="text-2xl font-black tracking-tight mb-1">Book Appointment</h3>
             <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em]">${hospital.name}</p>
          </div>
          <button onClick=${onClose} className="p-3 bg-white/10 hover:bg-red-500 rounded-full transition-all active:scale-90">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-10">
          ${step === 1 ? html`
            <form onSubmit=${handleConfirm} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Date</label>
                    <input required type="date" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:border-emerald-500 font-bold" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Slot</label>
                    <select className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:border-emerald-500 font-bold appearance-none cursor-pointer">
                       <option>Morning (09:00 - 12:00)</option>
                       <option>Afternoon (13:00 - 17:00)</option>
                       <option>Evening (18:00 - 21:00)</option>
                    </select>
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient Name</label>
                 <input required type="text" placeholder="Full Legal Name" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:border-emerald-500 font-bold" />
              </div>
              <button 
                type="submit"
                disabled=${loading}
                className="w-full bg-emerald-500 text-white py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-100 hover:bg-emerald-600 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50"
              >
                ${loading ? 'Processing...' : 'Confirm Appointment'}
                ${!loading && html`<span className="text-xl">→</span>`}
              </button>
            </form>
          ` : html`
            <div className="text-center py-10 space-y-8 animate-in">
               <div className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-5xl">✓</div>
               <div>
                  <h3 className="text-3xl font-black text-[#061138]">Requested</h3>
                  <p className="text-slate-500 font-medium mt-4 px-8">Confirmation in 15 mins.</p>
               </div>
               <button onClick=${onClose} className="w-full bg-[#061138] text-white py-5 rounded-[24px] font-black">Close</button>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
};

export default BookingModal;