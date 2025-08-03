import React from "react";

const AboutUs = () => {
  return (
    <div className="w-full h-full overflow-y-auto">
      <section className="about-us-section relative bg-nilphyx-secondary min-h-full">
        <div className="content-container py-6 sm:py-8 lg:py-12 px-4 sm:px-6 lg:px-8 max-w-full mx-auto text-center relative">
          {/* NILPHYX Brand Badge */}
          <div className="inline-flex flex-col sm:flex-row justify-center items-center py-2 px-3 sm:px-4 mb-4 sm:mb-6 text-xs sm:text-sm text-nilphyx-primary bg-nilphyx-accent rounded-full nilphyx-shadow">
            <span className="text-xs bg-nilphyx-secondary rounded-full text-white px-3 py-1 mb-2 sm:mb-0 sm:me-3 nilphyx-logo">
              NILPHYX
            </span>
            <span className="text-xs sm:text-sm font-medium text-center">
              🎯 Intelligence • Strategy • Network
            </span>
            <div className="nilphyx-hexagon w-3 h-3 sm:w-4 sm:h-4 bg-nilphyx-secondary ml-0 sm:ml-2 mt-1 sm:mt-0"></div>
          </div>

          {/* NILPHYX Heading */}
          <h1 className="mb-4 sm:mb-6 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold text-nilphyx-primary px-2">
            <span className="nilphyx-logo">NILPHYX</span> Quizzer
          </h1>
          
          <p className="mb-3 sm:mb-4 text-sm sm:text-base lg:text-lg font-medium text-nilphyx-accent px-2">
            🌟 Simple • Fun • Community-Driven 🌟
          </p>

        {/* Brand Description */}
        <p className="mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg xl:text-xl font-normal text-nilphyx-secondary px-2 sm:px-4 lg:px-8 max-w-4xl mx-auto leading-relaxed">
          NILPHYX Quizzer is a simple quizzing platform built to be fun with communities and hangouts in mind. 
          Experience seamless quiz hosting and participation that brings people together through interactive learning and entertainment.
        </p>

        {/* Features Grid */}
        <div className="features-container mb-8 sm:mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-2 sm:px-4 lg:px-8">
          {/* Community Focus */}
          <div className="nilphyx-card p-4 sm:p-6 rounded-lg text-center">
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">🤝</div>
            <h3 className="text-base sm:text-lg font-semibold text-nilphyx-primary mb-2">Community First</h3>
            <p className="text-xs sm:text-sm text-nilphyx-secondary leading-relaxed">
              Built for hangouts, study groups, and fun gatherings. Connect with friends through engaging quizzes.
            </p>
          </div>

          {/* Simple Platform */}
          <div className="nilphyx-card p-4 sm:p-6 rounded-lg text-center">
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">⚡</div>
            <h3 className="text-base sm:text-lg font-semibold text-nilphyx-primary mb-2">Simple & Fast</h3>
            <p className="text-xs sm:text-sm text-nilphyx-secondary leading-relaxed">
              No complex setup required. Create and join quizzes instantly with just a room key.
            </p>
          </div>

          {/* Strategic Learning */}
          <div className="nilphyx-card p-4 sm:p-6 rounded-lg text-center sm:col-span-2 lg:col-span-1">
            <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">🧠</div>
            <h3 className="text-base sm:text-lg font-semibold text-nilphyx-primary mb-2">Smart Design</h3>
            <p className="text-xs sm:text-sm text-nilphyx-secondary leading-relaxed">
              Strategically designed for maximum engagement and learning through interactive gameplay.
            </p>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="strategy-highlight p-3 sm:p-4 rounded-lg mb-6 sm:mb-8 text-left max-w-full sm:max-w-2xl mx-auto">
          <h3 className="text-base sm:text-lg font-semibold text-nilphyx-primary mb-2 sm:mb-3">🔧 Built on Excellence</h3>
          <p className="text-xs sm:text-sm text-nilphyx-secondary mb-2 leading-relaxed">
            NILPHYX utilized the <span className="font-semibold text-nilphyx-primary">QuizCast</span> open-source project 
            as our foundation, enhancing it with our intelligence and strategic approach to create a superior quizzing experience.
          </p>
          <p className="text-xs text-nilphyx-accent">
            Open Source ➜ Strategic Enhancement ➜ Community Impact
          </p>
        </div>

        {/* Call to Action */}
          <div className="flex flex-col gap-3 sm:gap-4 justify-center items-center px-2">
            <a href="/" className="nilphyx-button px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base w-full sm:w-auto max-w-xs">
              🚀 Start Your Quiz Journey
            </a>
            <span className="text-xs sm:text-sm text-nilphyx-secondary text-center">
              Join the NILPHYX community today!
            </span>
          </div>
          
          {/* NILPHYX Brand Background Gradient */}
        <div className="bg-gradient-to-b from-nilphyx-ashen-ochre to-transparent w-full h-full absolute top-0 left-0 z-0 opacity-20 sm:opacity-30"></div>
      </div>
      </section>
    </div>
  );
};

export default AboutUs;
