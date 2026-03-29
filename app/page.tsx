"use client";

import { useState, useEffect } from "react";
import { Loader2, PlayCircle, Unlock, Heart } from "lucide-react";

export default function UnlockPage() {
  const [isLoading, setIsLoading] = useState(true);

  // Brief loading state for smooth entry
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-6" />
        <h2 className="text-xl font-bold text-slate-800 mb-2">Preparing Content</h2>
        <p className="text-sm font-medium text-slate-500">Just a moment...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 py-10 font-sans selection:bg-blue-100">
      
      {/* The Reveal UI */}
      <div className="w-full max-w-md animate-fade-in-up">
        
        {/* Main Card */}
        <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden mb-6 border border-slate-100">
          
          <div className="px-6 py-10 sm:p-10 text-center relative">
            {/* Top icon */}
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Unlock className="w-8 h-8 text-blue-500" strokeWidth={2} />
            </div>

            <h1 className="text-2xl sm:text-[28px] font-extrabold text-slate-900 mb-4 leading-tight tracking-tight">
              Unlock the Full Video
            </h1>
            
            <div className="bg-slate-50 rounded-xl p-4 mb-8">
              <p className="text-slate-600 text-[15px] sm:text-base leading-relaxed font-medium">
                We rely on our sponsors to keep our content free. Please complete one quick, free offer below to instantly unlock your access!
              </p>
            </div>

            {/* The Money Area (The Offer) */}
            <a 
              href="{%offer_link%}"
              className="group relative block w-full bg-white border-2 border-slate-200 hover:border-blue-500 rounded-2xl p-5 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 mb-3 text-left focus:outline-none focus:ring-4 focus:ring-blue-100"
              style={{ textDecoration: 'none' }}
            >
              <div className="flex items-center space-x-5 mb-6 relative z-10">
                <img 
                  src="{%offer_image%}" 
                  alt="Sponsor Application" 
                  className="w-[76px] h-[76px] rounded-2xl shadow-sm object-cover bg-slate-100 border border-slate-200 flex-shrink-0"
                />
                <div className="flex-1">
                  <h3 className="text-[19px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                    {"{%offer_name%}"}
                  </h3>
                  <div className="mt-2 text-xs font-bold text-blue-700 bg-blue-50 inline-flex px-2.5 py-1 rounded-md tracking-wide">
                    Free Sponsor Offer
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button 
                type="button"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-[18px] py-4 px-6 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center space-x-2 z-10"
              >
                <span>Complete to Unlock</span>
                <PlayCircle className="w-5 h-5 ml-1" />
              </button>
            </a>
            
          </div>
        </div>

        {/* Footer */}
        <div className="text-center animate-fade-in-up flex flex-col items-center justify-center space-y-2 opacity-80" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <div className="flex items-center space-x-1.5 text-sm font-semibold text-slate-500">
            <span>Thank you for your support</span>
            <Heart className="w-4 h-4 text-red-400 fill-current" />
          </div>
          <p className="text-[11px] sm:text-xs font-medium text-slate-400 tracking-wider">
            © {new Date().getFullYear()} | No Credit Card Required
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
}
