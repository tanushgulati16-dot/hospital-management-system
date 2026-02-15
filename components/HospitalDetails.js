import React from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

const HospitalDetails = ({ hospital, onBack, onBook }) => {
  return html`
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <!-- Navigation -->
      <div className="flex justify-between items-center px-4">
        <button 
          onClick=${onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-emerald-500 transition-colors font-bold"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Results
        </button>
        <button 
          onClick=${onBook}
          className="bg-emerald-500 text-white px-8 py-3 rounded-lg font-black shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all active:scale-95"
        >
          Book Appointment Now
        </button>
      </div>

      <!-- Header Info -->
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mx-4">
        <div className="relative h-96">
          <img 
            src=${hospital.imageUrl} 
            alt=${hospital.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-70"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white w-full">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-emerald-500 px-4 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest">
                ${hospital.type}
              </span>
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded text-sm font-bold">
                <svg className="w-4 h-4 text-orange-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                ${hospital.ratingCountText} Rating
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-3">${hospital.name}</h1>
            <p className="text-slate-200 text-lg flex items-center gap-2 font-medium">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              ${hospital.address}, INDIA
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border-t border-slate-100">
          <div className="p-8 flex items-center gap-4">
            <div className="bg-emerald-50 p-4 rounded-xl text-emerald-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Phone</p>
              <p className="text-lg font-black text-[#061138]">${hospital.phone}</p>
            </div>
          </div>
          <div className="p-8 flex items-center gap-4">
            <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Email</p>
              <p className="text-lg font-black text-[#061138]">${hospital.email}</p>
            </div>
          </div>
          <div className="p-8 flex items-center gap-4">
            <div className="bg-slate-50 p-4 rounded-xl text-[#061138]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Capacity</p>
              <p className="text-lg font-black text-[#061138]">${hospital.totalBeds} Beds</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-3xl font-black text-[#061138] mb-6">Overview</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium mb-10">
              ${hospital.description || "Our medical center is dedicated to providing high-quality, compassionate care to the community. With state-of-the-art diagnostic tools and a team of seasoned specialists, we ensure every patient receives personalized treatment for optimal recovery."}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div>
                  <h3 className="text-xl font-black text-[#061138] mb-4">Core Specializations</h3>
                  <div className="flex flex-wrap gap-2">
                    ${hospital.specializations.map(spec => html`
                      <span key=${spec} className="px-5 py-2.5 bg-slate-50 text-slate-700 rounded-lg text-sm font-bold border border-slate-100">
                        ${spec}
                      </span>
                    `)}
                  </div>
               </div>
               <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                  <h3 className="text-xl font-black text-[#061138] mb-4">Facility Status</h3>
                  <ul className="space-y-3">
                     <li className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        Emergency: 24/7 Service Available
                     </li>
                     <li className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        OPD: 08:00 AM - 10:00 PM
                     </li>
                     <li className="flex items-center gap-3 text-sm font-bold text-slate-700">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        Tele-Consultation Ready
                     </li>
                  </ul>
               </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-black text-[#061138] mb-6">Contact & Information</h3>
            <div className="space-y-4 mb-8">
               <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Direct Hotline</p>
                  <p className="text-base font-black text-[#061138]">${hospital.phone}</p>
               </div>
               <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Email Inquiry</p>
                  <p className="text-base font-black text-[#061138]">${hospital.email}</p>
               </div>
            </div>
            <button 
              onClick=${onBook}
              className="w-full bg-[#061138] text-white py-4 rounded-xl font-black hover:bg-emerald-500 transition-all flex items-center justify-center gap-3"
            >
              Book Now <span className="text-xl">→</span>
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-[#061138] p-8 rounded-2xl text-white">
            <h3 className="text-xl font-black mb-4">Patient Assurance</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm font-bold text-blue-100">
                <span className="text-emerald-400 mt-1">✓</span>
                ISO Certified Medical Protocols
              </li>
              <li className="flex items-start gap-3 text-sm font-bold text-blue-100">
                <span className="text-emerald-400 mt-1">✓</span>
                Verified Expert Doctors
              </li>
              <li className="flex items-start gap-3 text-sm font-bold text-blue-100">
                <span className="text-emerald-400 mt-1">✓</span>
                Advanced Hygiene Maintenance
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
};

export default HospitalDetails;
