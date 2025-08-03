import React from "react";

const Welcome = ({ setRightComponent }) => {
  return (
    <div className="bg-nilphyx-secondary w-full p-4 md:p-6 lg:p-8 rounded-lg nilphyx-border nilphyx-shadow-lg">
      <div className="flex flex-col items-center text-center">
        <a className="flex flex-col items-center space-y-2 md:space-y-0 md:space-x-3 rtl:space-x-reverse">
          <img
            src="logo.png"
            className="h-36 md:h-20 lg:h-24 transform hover:scale-110 transition-transform duration-300"
            alt="NILPHYX Logo"
          />
        </a>
        
        <h1 className="text-nilphyx-primary text-3xl md:text-4xl lg:text-5xl font-bold mb-3 tracking-tight animate-fade-in">
          Welcome, Champ! 🏆
        </h1>
        
        <div className="mb-6">
          <p className="text-md md:text-lg font-medium nilphyx-text-muted mb-2">
            Ready to <span className="font-semibold text-nilphyx-primary">level up</span> your brain? ⚡
          </p>
          <p className="text-sm text-nilphyx-primary font-medium animate-pulse">
            Join the quiz revolution and become a knowledge master! 🚀
          </p>
        </div>

        {/* Quick stats */}
        <div className="flex justify-center gap-4 mb-6 text-xs font-medium nilphyx-text-muted">
          <span className="animate-bounce" style={{animationDelay: '0s'}}>🏆 Win Battles</span>
          <span className="animate-bounce" style={{animationDelay: '0.3s'}}>🧠 Get Smarter</span>
          <span className="animate-bounce" style={{animationDelay: '0.6s'}}>⚡ Think Faster</span>
        </div>

        <a
          className="group cursor-pointer inline-flex items-center py-3 px-6 text-base font-semibold text-white bg-nilphyx-primary rounded-lg 
                     hover:bg-nilphyx-accent hover:text-nilphyx-primary transform hover:scale-105 active:scale-95
                     transition-all duration-300 nilphyx-shadow-lg hover:nilphyx-shadow relative overflow-hidden"
          onClick={() => setRightComponent("AboutUs")}
        >
          <span className="relative z-10 flex items-center gap-2">
            🚀 <span>About Nilphyx Quizzer</span>
          </span>
          <svg
            className="w-4 h-4 ml-2 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
        </a>
      </div>
    </div>
  );
};

export default Welcome;
