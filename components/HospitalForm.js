import React, { useState, useEffect } from 'react';
import htm from 'htm';
import { HOSPITAL_TYPES, COMMON_SPECIALIZATIONS } from '../constants.js';

const html = htm.bind(React.createElement);

const HospitalForm = ({ initialData, onSubmit, onCancel, title }) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    email: '',
    type: 'Hospital',
    rating: 5,
    ratingCountText: '0',
    doctorCount: 0,
    totalBeds: 50,
    specializations: [],
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800',
    description: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'totalBeds' || name === 'rating' || name === 'doctorCount' ? Number(value) : value
    }));
  };

  const handleSpecToggle = (spec) => {
    setFormData(prev => {
      const specs = prev.specializations.includes(spec)
        ? prev.specializations.filter(s => s !== spec)
        : [...prev.specializations, spec];
      return { ...prev, specializations: specs };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return html`
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-w-4xl mx-auto animate-in">
      <div className="bg-[#061138] px-10 py-6 flex justify-between items-center text-white">
        <h2 className="text-2xl font-black tracking-tight">${title}</h2>
        <button onClick=${onCancel} className="p-2 hover:bg-white/10 rounded-full transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit=${handleSubmit} className="p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Hospital Name</label>
              <input required name="name" value=${formData.name} onChange=${handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:border-emerald-500" />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Email Address</label>
              <input required type="email" name="email" value=${formData.email} onChange=${handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:border-emerald-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Phone</label>
                <input required name="phone" value=${formData.phone} onChange=${handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:border-emerald-500" />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Type</label>
                <select name="type" value=${formData.type} onChange=${handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:border-emerald-500 appearance-none">
                  ${HOSPITAL_TYPES.map(t => html`<option key=${t} value=${t}>${t}</option>`)}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Total Beds</label>
                <input type="number" name="totalBeds" value=${formData.totalBeds} onChange=${handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:border-emerald-500" />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Rating</label>
                <input type="number" name="rating" min="1" max="5" step="0.1" value=${formData.rating} onChange=${handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold outline-none focus:border-emerald-500" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Specializations</label>
              <div className="flex flex-wrap gap-2 p-2 bg-slate-50 border border-slate-100 rounded-2xl">
                ${COMMON_SPECIALIZATIONS.map(spec => html`
                  <button type="button" key=${spec} onClick=${() => handleSpecToggle(spec)} className=${`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                    formData.specializations.includes(spec) ? 'bg-[#061138] text-white shadow-lg' : 'bg-white text-slate-400'
                  }`}>
                    ${spec}
                  </button>
                `)}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex justify-end gap-4">
          <button type="button" onClick=${onCancel} className="px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs text-slate-400 hover:text-red-500 transition-colors">Cancel</button>
          <button type="submit" className="bg-emerald-500 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95">Save Facility</button>
        </div>
      </form>
    </div>
  `;
};

export default HospitalForm;