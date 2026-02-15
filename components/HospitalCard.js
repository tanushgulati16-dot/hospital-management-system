import React from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

const HospitalCard = ({ hospital, onClick, isAdmin, onEdit, onDelete }) => {
  return html`
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row group hover:shadow-xl transition-all duration-300">
      <div className="relative md:w-56 h-56 flex-shrink-0 overflow-hidden">
        <img 
          src=${hospital.imageUrl} 
          alt=${hospital.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex gap-2">
           <button className="w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-[#061138] hover:bg-emerald-500 hover:text-white transition-colors shadow-sm">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
           </button>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-4">
             <div className="flex gap-2">
                <span className="bg-emerald-500 text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full">Hospital</span>
             </div>
             <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-orange-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">${hospital.ratingCountText} Rating</span>
             </div>
          </div>
          
          <h3 onClick=${() => onClick(hospital)} className="text-xl font-black text-[#061138] mb-2 group-hover:text-emerald-500 transition-colors cursor-pointer">
            ${hospital.name}
          </h3>

          <div className="flex items-center gap-2 text-slate-400 text-xs mb-6 font-bold uppercase tracking-widest">
            <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            ${hospital.address}, INDIA
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-50 pt-4">
          ${isAdmin ? html`
            <div className="flex gap-2">
              <button 
                onClick=${() => onEdit(hospital)}
                className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
              >
                Edit
              </button>
              <button 
                onClick=${() => onDelete(hospital.id)}
                className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all"
              >
                Delete
              </button>
            </div>
          ` : html`
            <button 
              onClick=${() => onClick(hospital)}
              className="text-blue-600 font-black text-[10px] flex items-center gap-1 hover:gap-2 transition-all uppercase tracking-widest"
            >
              Book Today <span className="text-xl">→</span>
            </button>
          `}
          <div className="flex items-center gap-2 text-[#061138] text-[10px] font-black uppercase tracking-widest">
            <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            ${hospital.doctorCount} Doctors
          </div>
        </div>
      </div>
    </div>
  `;
};

export default HospitalCard;