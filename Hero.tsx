
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  const landingImageUrl = "https://images.pexels.com/photos/14750480/pexels-photo-14750480.jpeg";

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full h-[85vh] md:h-screen min-h-[550px] flex items-center justify-center overflow-hidden bg-stone-900">
      <div className="absolute inset-0 z-0">
        <img 
          src={landingImageUrl}
          alt="Majestic Dubai Desert Safari"
          className="w-full h-full object-cover object-center"
          style={{ 
            animation: 'simpleken 30s linear infinite alternate',
            filter: 'brightness(0.7)',
          }}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-stone-900"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
        <div className="inline-block px-4 py-1.5 border border-gold/40 bg-black/40 backdrop-blur-md text-gold font-bold text-[10px] md:text-xs tracking-[0.4em] uppercase mb-8 shadow-2xl rounded-sm">
          Sahara Gold Exclusive
        </div>
        
        <h1 className="text-4xl sm:text-7xl md:text-9xl font-serif font-bold mb-6 md:mb-8 leading-[1.1] tracking-tight drop-shadow-2xl">
          Dubai's Ultimate <br /> 
          <span className="text-gold">Desert Safari</span>
        </h1>
        
        <p className="text-sm sm:text-lg md:text-2xl font-light text-stone-200 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed drop-shadow-lg">
          Experience the golden dunes with thrilling 4x4 dune bashing, camel rides, and luxury BBQ dinners.
        </p>

        <div className="flex flex-col items-center justify-center gap-5 md:gap-6">
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-[#25D366]/80 backdrop-blur-md hover:bg-[#25D366] text-white px-8 md:px-12 py-4 md:py-6 rounded-full font-bold text-lg md:text-2xl transition-all shadow-xl active:scale-95 animate-whatsapp-glow border border-white/20"
            >
              <svg className="w-5 h-5 md:w-8 md:h-8 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book on WhatsApp
            </a>
            <a 
              href="#packages"
              onClick={(e) => scrollToSection(e, 'packages')}
              className="group flex items-center justify-center gap-4 border-2 border-white/40 hover:border-gold hover:text-gold text-white px-8 md:px-12 py-4 md:py-6 rounded-full font-bold text-base md:text-xl transition-all backdrop-blur-sm active:scale-95"
            >
              Explore Packages
            </a>
          </div>
          
          <div className="flex items-center gap-6 mt-2 drop-shadow-md">
             <div className="flex flex-col items-center gap-2">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                  <span className="relative flex h-2 w-2">
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-stone-100 text-[10px] font-bold uppercase tracking-[0.15em]">Live Booking System</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes simpleken {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        @keyframes whatsapp-glow {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
          70% { box-shadow: 0 0 0 20px rgba(37, 211, 102, 0); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
        }
        .animate-whatsapp-glow {
          animation: whatsapp-glow 2s infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
