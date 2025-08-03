"use client";

import React, { useState, useEffect } from "react";

const MobileOrientationPopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const checkMobileAndOrientation = () => {
      const isMobile = window.innerWidth <= 768;
      const isPortrait = window.innerHeight > window.innerWidth;
      
      if (isMobile && isPortrait) {
        setShowPopup(true);
      } else {
        setShowPopup(false);
      }
    };

    // Check on mount
    checkMobileAndOrientation();

    // Check on resize/orientation change
    window.addEventListener('resize', checkMobileAndOrientation);
    window.addEventListener('orientationchange', () => {
      setTimeout(checkMobileAndOrientation, 100); // Delay for orientation change
    });

    return () => {
      window.removeEventListener('resize', checkMobileAndOrientation);
      window.removeEventListener('orientationchange', checkMobileAndOrientation);
    };
  }, []);

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999] p-4 nilphyx-mobile-overlay">
      <div className="bg-nilphyx-secondary rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl border border-nilphyx-ashen-ochre">
        <div className="text-center">
          {/* Rotate Phone Icon */}
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <svg 
                className="w-20 h-20 text-nilphyx-primary animate-bounce" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" 
                />
              </svg>
              <div className="absolute -right-2 -top-2">
                <svg 
                  className="w-8 h-8 text-nilphyx-burnt-umber animate-spin" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                  />
                </svg>
              </div>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-nilphyx-primary mb-3 font-poppins">
            Better Experience Awaits!
          </h3>
          
          <p className="text-nilphyx-slate-gray mb-6 text-sm leading-relaxed font-poppins">
            For the optimal <span className="font-semibold text-nilphyx-primary">Nilphyx Quizzer</span> experience, 
            please rotate your device to landscape mode or use a desktop computer.
          </p>
          
          <button 
            onClick={() => setShowPopup(false)}
            className="w-full bg-nilphyx-primary text-nilphyx-secondary py-3 px-6 rounded-xl font-semibold hover:bg-nilphyx-burnt-umber transition-all duration-200 transform hover:scale-105 active:scale-98 font-poppins nilphyx-mobile-button"
          >
            Continue Anyway
          </button>
          
          <p className="text-xs text-nilphyx-slate-gray mt-4 font-poppins">
            This message will show again until you rotate your device
          </p>
        </div>
      </div>
    </div>
  );
};

export default MobileOrientationPopup;
