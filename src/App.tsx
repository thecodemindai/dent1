/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Clock, 
  CheckCircle2,
  X,
  MapPin,
  Search,
  Phone,
  Instagram,
  Facebook
} from 'lucide-react';
import { GlassShelf, ShelfItem } from './components/GlassShelf';
import { DOCTORS, SERVICES, CLINIC_IMAGES, Service } from './data';
import { cn } from './lib/utils';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const categories = ['All', 'Cosmetic', 'General', 'Orthodontics', 'Surgery', 'Clinic Tour'];

  const filteredServices = selectedCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  const isClinicView = selectedCategory === 'Clinic Tour';

  return (
    <div className="min-h-screen w-full bg-[#F3F0FF] font-sans text-[#1A1A1A] relative overflow-hidden">
      
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-pink-100/40 rounded-full blur-[100px]" />
      </div>

      {/* Public Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Logo removed as requested */}
            <span className="font-serif font-bold text-2xl tracking-tight text-[#2D2438]">Lavender Dental</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#treatments" className="text-sm font-medium text-gray-600 hover:text-[#7C3AED] transition-colors">Treatments</a>
            <a href="#specialists" className="text-sm font-medium text-gray-600 hover:text-[#7C3AED] transition-colors">Specialists</a>
            <a href="#clinic" className="text-sm font-medium text-gray-600 hover:text-[#7C3AED] transition-colors">Our Clinic</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right">
              <p className="text-xs font-bold text-gray-900">Call Us</p>
              <p className="text-xs text-gray-500">+91 98765 43210</p>
            </div>
            <button className="p-3 bg-[#7C3AED] rounded-full shadow-lg hover:shadow-purple-300/50 hover:scale-105 transition-all duration-300 group border border-white/20">
               <Phone className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-12 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
        
        {/* Hero Section */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/60 mb-8 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700">Accepting New Patients</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-[0.9] text-[#2D2438] mb-8 font-serif">
              World Class <br />
              Dental Care <br />
              In India
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-medium max-w-lg leading-relaxed">
              Experience advanced dental treatments in a relaxing, spa-like environment. Trusted by 10,000+ happy smiles across Bangalore.
            </p>
          </motion.div>
          
          {/* Desktop Stat */}
          <div className="hidden md:block text-right opacity-60 hover:opacity-100 transition-opacity duration-500">
            <span className="text-9xl font-bold tracking-tighter font-serif block leading-[0.8] text-[#2D2438]">10k+</span>
            <span className="text-xl font-medium uppercase tracking-widest text-gray-500">Happy Smiles</span>
          </div>
        </div>

        {/* Content Grid (Desktop: Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Services (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-10" id="treatments">
            
            {/* Modern Filters & Header */}
            <div className="sticky top-24 z-30 -mx-4 px-4 md:mx-0 md:px-0">
              <div className="w-full bg-white/60 backdrop-blur-xl border border-white/50 shadow-xl shadow-purple-900/5 p-1.5 rounded-full flex items-center justify-center">
                <div className="flex gap-1 overflow-x-auto pb-1 md:pb-0 scrollbar-hide px-2 md:px-0 items-center w-full md:w-auto justify-start md:justify-center">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={cn(
                        "relative px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 z-10",
                        selectedCategory === cat 
                          ? "text-white" 
                          : "text-gray-600 hover:text-black hover:bg-white/40"
                      )}
                    >
                      {selectedCategory === cat && (
                        <motion.div
                          layoutId="activeCategory"
                          className="absolute inset-0 bg-[#2D2438] rounded-full -z-10 shadow-md"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              <AnimatePresence mode='wait'>
                {isClinicView ? (
                  CLINIC_IMAGES.map((img) => (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={img.id}
                      className="group cursor-pointer"
                    >
                      <div className="relative aspect-video rounded-2xl overflow-hidden mb-3 shadow-sm bg-white">
                        <img 
                          src={img.image} 
                          alt={img.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                      </div>
                      <h4 className="font-bold text-sm leading-tight text-[#2D2438]">{img.title}</h4>
                      <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">{img.category}</span>
                    </motion.div>
                  ))
                ) : (
                  filteredServices.map((service) => (
                    <motion.div
                      layoutId={`service-${service.id}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={service.id}
                      onClick={() => {
                        setSelectedService(service);
                        setIsBookingOpen(true);
                      }}
                      className="group cursor-pointer bg-white/70 backdrop-blur-md p-3 rounded-[2rem] hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 border border-white/60 hover:border-purple-200 hover:-translate-y-1"
                    >
                      <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 shadow-inner bg-gray-100">
                        <img 
                          src={service.image} 
                          alt={service.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm text-[#2D2438]">
                          ₹{service.price.toLocaleString('en-IN')}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                           <span className="bg-[#2D2438] text-white backdrop-blur-xl px-5 py-2.5 rounded-full font-bold text-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Book Now</span>
                        </div>
                      </div>
                      <div className="px-2 pb-2">
                        <h4 className="font-bold text-lg leading-tight font-serif mb-1.5 text-[#2D2438]">{service.title}</h4>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider bg-white/50 px-2 py-1 rounded-md">{service.category}</span>
                          <div className="flex items-center gap-1 text-xs text-gray-400 font-medium">
                            <Clock className="w-3.5 h-3.5" /> {service.duration}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Specialists (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6" id="specialists">
            <div className="flex justify-between items-end">
              <h2 className="text-xl font-bold font-serif text-[#2D2438]">Top Specialists</h2>
              <button className="text-sm font-medium text-gray-500 hover:text-[#7C3AED] flex items-center gap-1 transition-colors">
                View all <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Desktop: Vertical List / Mobile: Glass Shelf */}
            <div className="hidden lg:flex flex-col gap-4">
              {DOCTORS.map((doctor) => (
                <div key={doctor.id} className="flex items-center gap-4 p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50 hover:bg-white hover:shadow-xl hover:shadow-purple-500/5 transition-all cursor-pointer group">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm shrink-0 border border-white">
                    <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg leading-tight text-[#2D2438]">{doctor.name}</h3>
                    <p className="text-xs text-[#7C3AED] font-bold uppercase tracking-wider mb-1">{doctor.specialty}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                       <span className="text-yellow-500">★</span> {doctor.rating} ({doctor.reviews} reviews)
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-4 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:border-[#7C3AED] hover:text-[#7C3AED] hover:bg-purple-50 transition-all cursor-pointer h-24 font-medium">
                View All Specialists
              </div>
            </div>

            {/* Mobile/Tablet View for Doctors */}
            <div className="lg:hidden">
              <GlassShelf>
                {DOCTORS.map((doctor) => (
                  <ShelfItem 
                    key={doctor.id}
                    image={doctor.image}
                    title={doctor.name.split(' ').slice(1).join(' ')} 
                    subtitle={doctor.specialty.split(' ')[0]} 
                  />
                ))}
              </GlassShelf>
            </div>

            {/* Promo Card (Desktop Only) */}
            <div className="hidden lg:block bg-[#2D2438] text-white p-8 rounded-[2rem] mt-8 relative overflow-hidden shadow-2xl shadow-purple-900/20">
               <div className="absolute top-0 right-0 w-48 h-48 bg-[#7C3AED] rounded-full blur-[80px] opacity-40 -translate-y-1/2 translate-x-1/2" />
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500 rounded-full blur-[60px] opacity-20 translate-y-1/2 -translate-x-1/2" />
               
               <h3 className="text-3xl font-serif font-bold mb-3 relative z-10">New Patient?</h3>
               <p className="text-gray-300 text-sm mb-8 relative z-10 leading-relaxed">Get a complimentary consultation and X-ray for your first visit. Valid at our Indiranagar & Koramangala branches.</p>
               <button className="w-full py-3.5 bg-white text-[#2D2438] rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors relative z-10 shadow-lg">
                  Book Free Consultation
               </button>
            </div>

            {/* Footer Info */}
            <div className="mt-8 pt-8 border-t border-black/5">
               <div className="flex gap-4 mb-4">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer text-gray-600">
                     <Instagram className="w-5 h-5" />
                  </div>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#7C3AED] hover:text-white transition-all cursor-pointer text-gray-600">
                     <Facebook className="w-5 h-5" />
                  </div>
               </div>
               <p className="text-xs text-gray-500 leading-relaxed">
                 © 2024 Lavender Dental Studio.<br/>
                 123, Park Street, Indiranagar,<br/>
                 Bangalore, Karnataka 560038
               </p>
            </div>
          </div>

        </div>
      </main>

      {/* Booking Modal Overlay */}
      <AnimatePresence>
        {isBookingOpen && selectedService && (
          <BookingModal 
            service={selectedService} 
            onClose={() => setIsBookingOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function BookingModal({ service, onClose }: { service: Service; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<number | null>(null);
  
  // Generate next 7 days
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.getDate(),
      full: d
    };
  });

  const timeSlots = ['09:00', '10:30', '13:00', '14:30', '16:00'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4 sm:p-6"
    >
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl relative"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/40 z-10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Image */}
        <div className="h-48 relative">
          <img src={service.image} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
            <div>
              <p className="text-white/80 text-xs font-bold uppercase tracking-wider mb-1">{service.category}</p>
              <h2 className="text-white text-3xl font-bold font-serif leading-none">{service.title}</h2>
            </div>
          </div>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {service.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-black text-lg">${service.price}</span>
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-4 font-serif">Select Date</h3>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
                  {days.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => setDate(d.date)}
                      className={cn(
                        "flex flex-col items-center justify-center min-w-[64px] h-[84px] rounded-2xl border transition-all duration-300",
                        date === d.date 
                          ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xl scale-105" 
                          : "bg-white border-gray-100 text-gray-400 hover:border-gray-300 hover:bg-gray-50"
                      )}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider mb-1">{d.day}</span>
                      <span className="text-2xl font-serif font-medium">{d.date}</span>
                    </button>
                  ))}
                </div>

                <h3 className="font-bold text-lg mb-4 mt-2 font-serif">Available Time</h3>
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {timeSlots.map((time) => (
                    <button key={time} className="py-2.5 rounded-xl border border-gray-100 text-sm font-medium text-gray-600 hover:border-black hover:text-black hover:bg-gray-50 transition-all">
                      {time}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => setStep(2)}
                  disabled={!date}
                  className="w-full py-4 bg-[#7C3AED] text-white rounded-2xl font-bold text-lg shadow-lg shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#6D28D9] active:scale-95 transition-all"
                >
                  Confirm Booking
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  type="spring"
                  className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>
                <h3 className="text-3xl font-bold mb-2 font-serif">Booking Confirmed!</h3>
                <p className="text-gray-500 mb-8 max-w-[200px] mx-auto">
                  You're all set for {service.title} on the {date}th.
                </p>
                
                <div className="bg-gray-50 p-4 rounded-2xl mb-8 flex items-center gap-4 text-left">
                   <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-purple-600">
                      <MapPin className="w-6 h-6" />
                   </div>
                   <div>
                      <p className="font-bold text-sm">Lavender Dental Studio</p>
                      <p className="text-xs text-gray-500">123 Smile Avenue, NY</p>
                   </div>
                </div>

                <button 
                  onClick={onClose}
                  className="w-full py-4 bg-[#1A1A1A] text-white rounded-2xl font-bold hover:bg-black transition-colors"
                >
                  Done
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

