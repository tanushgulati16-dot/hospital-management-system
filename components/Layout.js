import React from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

const Layout = ({ children, onHome, onLogin, onContact, onAppointment }) => {
  return html`
    <div className="min-h-screen flex flex-col bg-white">
      <div className="bg-[#061138] text-white py-2 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <p>Caring Today for a Healthier Tomorrow and Forever</p>
          <button onClick=${onAppointment} className="flex items-center gap-1 font-semibold hover:text-emerald-400 transition-colors">
            Find A Doctor <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      <div className="bg-white py-6 border-b">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick=${onHome}>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-[#061138]">AAROGYA</span>
              <span className="text-xs font-bold tracking-[0.3em] text-[#061138] -mt-1">GLOBAL</span>
            </div>
            <div className="w-10 h-10 border-4 border-emerald-500 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-[#061138] rounded-full"></div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-emerald-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <div className="text-xs">
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[8px]">Emergency Line</p>
                <p className="font-bold text-[#061138]">+91 9876543212</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-emerald-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div className="text-xs">
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[8px]">Support Email</p>
                <p className="font-bold text-[#061138]">support@aarogya.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-sm sticky top-0 z-50 py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <ul className="hidden md:flex gap-8 text-sm font-bold text-[#061138]">
            <li className="cursor-pointer text-emerald-500 flex items-center gap-1" onClick=${onHome}>Hospitals <span className="text-xs">+</span></li>
            <li className="cursor-pointer hover:text-emerald-500 transition-colors" onClick=${onContact}>Contact</li>
          </ul>

          <div className="flex items-center gap-4">
            <button onClick=${onLogin} className="text-sm font-bold text-[#061138] flex items-center gap-2 hover:text-emerald-500 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              Login/Register
            </button>
            <button onClick=${onAppointment} className="bg-emerald-500 text-white px-6 py-2 rounded font-bold flex items-center gap-2 hover:bg-emerald-600 transition-all shadow-sm active:scale-95">
              Make An Appointment <span>→</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        ${children}
      </main>

      <footer className="bg-[#061138] pt-12 pb-8 text-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between text-xs text-slate-500 font-bold gap-4 border-t border-slate-800 pt-8">
          <p>© aarogyaglobal.com</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
  `;
};

export default Layout;