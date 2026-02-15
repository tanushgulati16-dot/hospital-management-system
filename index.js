import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import htm from 'htm';

// Import all local components and constants
import { ViewMode } from './constants.js';
import { hospitalService } from './services/hospitalService.js';
import Layout from './components/Layout.js';
import HospitalCard from './components/HospitalCard.js';
import HospitalSearch from './components/HospitalSearch.js';
import HospitalDetails from './components/HospitalDetails.js';
import HospitalForm from './components/HospitalForm.js';
import BookingModal from './components/BookingModal.js';

const html = htm.bind(React.createElement);

const App = () => {
  // State Management
  const [viewMode, setViewMode] = useState(ViewMode.LIST);
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospitalId, setSelectedHospitalId] = useState(null);
  const [activeFilters, setActiveFilters] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingTarget, setBookingTarget] = useState(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [editingHospital, setEditingHospital] = useState(null);

  const ITEMS_PER_PAGE = 6;

  // Load data from Backend
  const loadHospitals = async () => {
    try {
      const data = await hospitalService.getAll();
      setHospitals(data);
    } catch (error) {
      console.error("Critical: Could not load data from API.", error);
    }
  };

  useEffect(() => {
    loadHospitals();
  }, []);

  // Filtering Logic
  const filteredHospitals = useMemo(() => {
    let result = [...hospitals];
    if (activeFilters) {
      if (activeFilters.location) {
        result = result.filter(h => h.city === activeFilters.location);
      }
      if (activeFilters.speciality) {
        result = result.filter(h => h.specializations.includes(activeFilters.speciality));
      }
    }
    return result;
  }, [hospitals, activeFilters]);

  const paginatedHospitals = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredHospitals.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredHospitals, currentPage]);

  const selectedHospital = useMemo(() => {
    return hospitals.find(h => h.id === selectedHospitalId);
  }, [hospitals, selectedHospitalId]);

  // Event Handlers (CRUD Integration)
  const handleSearch = (filters) => {
    setActiveFilters(filters);
    setCurrentPage(1);
  };

  const handleCreate = async (data) => {
    await hospitalService.create(data);
    await loadHospitals(); // Refresh UI with server data
    setViewMode(ViewMode.LIST);
  };

  const handleUpdate = async (data) => {
    if (editingHospital) {
      await hospitalService.update(editingHospital.id, data);
      await loadHospitals(); // Refresh UI with server data
      setViewMode(ViewMode.LIST);
      setEditingHospital(null);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this facility record?')) {
      await hospitalService.delete(id);
      await loadHospitals();
    }
  };

  const handleOpenBooking = (hospital) => {
    setBookingTarget(hospital);
    setShowBookingModal(true);
  };

  const renderContent = () => {
    if (viewMode === ViewMode.CREATE) {
      return html`
        <div class="py-20 px-4">
          <${HospitalForm} 
            title="Register New Medical Facility"
            onSubmit=${handleCreate}
            onCancel=${() => setViewMode(ViewMode.LIST)}
          />
        </div>
      `;
    }

    if (viewMode === ViewMode.EDIT && editingHospital) {
      return html`
        <div class="py-20 px-4">
          <${HospitalForm} 
            title=${`Update ${editingHospital.name}`}
            initialData=${editingHospital}
            onSubmit=${handleUpdate}
            onCancel=${() => setViewMode(ViewMode.LIST)}
          />
        </div>
      `;
    }

    if (viewMode === ViewMode.DETAILS && selectedHospital) {
      return html`
        <${HospitalDetails} 
          hospital=${selectedHospital}
          onBack=${() => setViewMode(ViewMode.LIST)}
          onBook=${() => handleOpenBooking(selectedHospital)}
        />
      `;
    }

    if (viewMode === ViewMode.LOGIN) {
      return html`
        <div class="max-w-md mx-auto py-32 px-4 animate-in">
          <div class="bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100">
            <h2 class="text-4xl font-black text-[#061138] mb-8 tracking-tight">Access Account</h2>
            <div class="space-y-6">
              <input type="email" placeholder="Email Address" class="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-emerald-500 font-bold text-sm" />
              <input type="password" placeholder="Password" class="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-emerald-500 font-bold text-sm" />
              <button onClick=${() => setIsAdminMode(!isAdminMode)} class="w-full bg-[#061138] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-500 transition-colors shadow-xl">
                ${isAdminMode ? 'Switch to Patient View' : 'Switch to Admin View'}
              </button>
              <button onClick=${() => setViewMode(ViewMode.LIST)} class="w-full border-2 border-[#061138] text-[#061138] py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-50 transition-colors">Confirm Account</button>
            </div>
          </div>
        </div>
      `;
    }

    if (viewMode === ViewMode.CONTACT) {
      return html`
        <div class="max-w-5xl mx-auto py-24 px-4 animate-in">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-16 bg-white p-16 rounded-[48px] shadow-2xl border border-slate-100">
            <div>
              <h2 class="text-4xl font-black text-[#061138] mb-6 tracking-tight">Global Support</h2>
              <p class="text-slate-400 mb-12 font-medium uppercase tracking-widest text-xs leading-loose">Our expert team is available 24/7 to assist with facility inquiries.</p>
              <div class="space-y-6">
                <div class="flex gap-5 items-center">
                  <div class="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center text-xl shadow-sm">📍</div>
                  <p class="text-[#061138] font-black uppercase tracking-widest text-[10px]">Orchid Center, India</p>
                </div>
              </div>
            </div>
            <div class="space-y-5">
              <input placeholder="Full Name" class="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold text-sm" />
              <button class="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95">Send Inquiry</button>
            </div>
          </div>
        </div>
      `;
    }

    // Default: ListView
    return html`
      <div class="animate-in">
        <section class="relative h-[550px] flex items-center justify-center overflow-hidden">
           <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" class="absolute inset-0 w-full h-full object-cover scale-105" alt="Hero Background"/>
           <div class="absolute inset-0 bg-[#061138]/70 backdrop-blur-[2px]"></div>
           <div class="relative text-center text-white px-4 max-w-4xl">
              <h1 class="text-7xl font-black mb-6 tracking-tighter leading-none">Find World-Class Healthcare</h1>
              <p class="text-[10px] font-black text-emerald-400 tracking-[0.4em] uppercase">
                ${isAdminMode ? 'Management Center' : 'India'} / <span class="text-white">Hospital Registry</span> / Advanced Search
              </p>
           </div>
        </section>

        <div class="max-w-7xl mx-auto px-4 pb-32">
          <${HospitalSearch} onSearch=${handleSearch} />

          ${isAdminMode && html`
            <div class="mt-20 flex justify-center">
              <button onClick=${() => setViewMode(ViewMode.CREATE)} class="bg-[#061138] text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl hover:bg-emerald-500 transition-all flex items-center gap-4">
                + Register New Medical Facility
              </button>
            </div>
          `}

          ${paginatedHospitals.length > 0 ? html`
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12 mt-24">
              ${paginatedHospitals.map(hospital => html`
                <${HospitalCard} 
                  key=${hospital.id} 
                  hospital=${hospital} 
                  isAdmin=${isAdminMode}
                  onEdit=${(h) => { setEditingHospital(h); setViewMode(ViewMode.EDIT); }}
                  onDelete=${handleDelete}
                  onClick=${(h) => {
                    setSelectedHospitalId(h.id);
                    setViewMode(ViewMode.DETAILS);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} 
                />
              `)}
            </div>
          ` : html`
            <div class="text-center py-32 mt-10">
              <p class="text-3xl font-black text-slate-200 uppercase tracking-widest">No Matches Found</p>
              <button onClick=${() => {setActiveFilters(null); setCurrentPage(1);}} class="mt-6 text-emerald-500 font-black uppercase tracking-widest text-xs hover:underline">Reset All Filters</button>
            </div>
          `}

          ${filteredHospitals.length > ITEMS_PER_PAGE && html`
            <div class="flex justify-center mt-24 gap-4">
               ${[1, 2].map(pageNum => html`
                 <button 
                  key=${pageNum}
                  onClick=${() => { setCurrentPage(pageNum); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
                  class=${`w-12 h-12 rounded-2xl border-2 transition-all flex items-center justify-center font-black ${
                    currentPage === pageNum ? 'bg-[#061138] text-white border-[#061138] shadow-2xl scale-110' : 'border-slate-100 text-slate-300 hover:border-emerald-500 hover:text-emerald-500 bg-white'
                  }`}
                 >
                  ${pageNum}
                 </button>
               `)}
            </div>
          `}
        </div>
      </div>
    `;
  };

  return html`
    <${Layout} 
      onHome=${() => { setViewMode(ViewMode.LIST); setSelectedHospitalId(null); setActiveFilters(null); setCurrentPage(1); window.scrollTo({top:0, behavior:'smooth'}); }}
      onLogin=${() => setViewMode(ViewMode.LOGIN)}
      onContact=${() => setViewMode(ViewMode.CONTACT)}
      onAppointment=${() => setViewMode(ViewMode.APPOINTMENT)}
    >
      ${renderContent()}
      ${showBookingModal && bookingTarget && html`
        <${BookingModal} 
          hospital=${bookingTarget} 
          onClose=${() => { setShowBookingModal(false); setBookingTarget(null); }} 
        />
      `}
    <//>
  `;
};

// Mount the app
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(html`<${App} />`);
}