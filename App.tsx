
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Packages from './components/Packages';
import Activities from './components/Activities';
import WhyChooseUs from './components/WhyChooseUs';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-stone-900 selection:bg-gold selection:text-stone-900 overflow-x-hidden">
      {/* 
        High-priority Floating UI 
        Mounted to body via Portals - bypasses parent context glitches
      */}
      <WhatsAppButton />

      <Navbar />
      
      <main className="relative z-0">
        <Hero />
        
        {/* Benefit Badges Bar */}
        <div className="bg-stone-900 py-10 border-y border-white/5 relative z-10">
          <div className="container mx-auto px-6 grid grid-cols-2 md:flex md:flex-row md:justify-around items-center gap-y-8 gap-x-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <span className="text-white font-bold text-[10px] md:text-sm uppercase tracking-wider">Pay on Pickup</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-white font-bold text-[10px] md:text-sm uppercase tracking-wider text-nowrap">Instant Booking</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-white font-bold text-[10px] md:text-sm uppercase tracking-wider">Fully Refundable</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              </div>
              <span className="text-white font-bold text-[10px] md:text-sm uppercase tracking-wider">Book now, Pay later</span>
            </div>
          </div>
        </div>

        <Packages />
        <Activities />
        <WhyChooseUs />
        <BookingForm />
      </main>

      <Footer />
    </div>
  );
};

export default App;
