import React, { useState } from 'react';
import htm from 'htm';
import { COMMON_SPECIALIZATIONS } from '../constants.js';

const html = htm.bind(React.createElement);

const HospitalSearch = ({ onSearch }) => {
  const [filters, setFilters] = useState({
    location: '',
    treatment: '',
    facility: '',
    speciality: 'Family Medicine'
  });

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSpecialityClick = (spec) => {
    setFilters(prev => ({ ...prev, speciality: spec }));
  };

  const triggerSearch = () => {
    onSearch(filters);
  };

  return html`
    <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-100 -mt-24 relative z-10 max-w-6xl mx-auto transition-all animate-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Location</label>
          <select 
            name="location"
            value=${filters.location}
            onChange=${handleSelectChange}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-600 font-bold outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">Select Location</option>
            <option value="Gurugram">Gurugram</option>
            <option value="Delhi">Delhi</option>
            <option value="Noida">Noida</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Treatment</label>
          <select 
            name="treatment"
            value=${filters.treatment}
            onChange=${handleSelectChange}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-600 font-bold outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">Select Treatment</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Urology">Urology</option>
            <option value="Dentistry">Dentistry</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Facility</label>
          <select 
            name="facility"
            value=${filters.facility}
            onChange=${handleSelectChange}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-600 font-bold outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">Select Facility</option>
            <option value="Trauma Center">Trauma Center</option>
            <option value="ICU">ICU</option>
            <option value="Maternity">Maternity</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Speciality</label>
          <select 
            name="speciality"
            value=${filters.speciality}
            onChange=${handleSelectChange}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-slate-600 font-bold outline-none focus:border-emerald-500 transition-all appearance-none cursor-pointer"
          >
            <option value="">Select Speciality</option>
            ${COMMON_SPECIALIZATIONS.map(s => html`<option key=${s} value=${s}>${s}</option>`)}
          </select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-wrap justify-center md:justify-start gap-2">
           ${COMMON_SPECIALIZATIONS.slice(0, 8).map(spec => html`
             <button 
               key=${spec} 
               onClick=${() => handleSpecialityClick(spec)}
               className=${`px-4 py-1.5 rounded-full text-[10px] font-black border transition-all uppercase tracking-widest ${
                 filters.speciality === spec 
                   ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-105' 
                   : 'bg-white border-slate-100 text-slate-400 hover:border-emerald-500 hover:text-emerald-500'
               }`}
             >
               ${spec}
             </button>
           `)}
        </div>
        <button 
          onClick=${triggerSearch}
          className="bg-emerald-500 text-white px-10 py-4 rounded-xl font-black flex items-center gap-3 hover:bg-emerald-600 transition-all active:scale-95 shadow-xl shadow-emerald-100 uppercase tracking-widest text-xs"
        >
          Search Now <span>→</span>
        </button>
      </div>
    </div>
  `;
};

export default HospitalSearch;