"use client";

import { useState } from "react";
import LeaderBoard from "./components/LeftPane/LeaderBoard";
import Welcome from "./components/LeftPane/Welcome";
import Login from "./components/RightPane/Login";
import SignUp from "./components/RightPane/SignUp";
import Join from "./components/RightPane/Join";
import BroadCast from "./components/RightPane/BroadCast";
import ReceiveMsg from "./components/RightPane/ReceiveMsg";
import RoomKey from "./components/RightPane/RoomKey";
import Qsettings from "./components/RightPane/Questions/Qsettings";
import EnteredQuiz from "./components/RightPane/Questions/EnteredQuiz";
import Qdisplay from "./components/RightPane/Session/Qdisplay";
import NavBar from "./components/RightPane/NavBar";
import AboutUs from "./components/RightPane/AboutUs";
import Profile from "./components/RightPane/Profile";
import ErrorNotify from "./components/Notification/ErrorNotify";
import SuccessNotify from "./components/Notification/SuccessNotify";
import AvailableQuiz from "./components/RightPane/AvailableQuiz";
import MobileOrientationPopup from "./components/MobileOrientationPopup";

export default function Home() {
  const [leftComponent, setLeftComponent] = useState("Welcome");
  const [rightComponent, setRightComponent] = useState("Join");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [isLeftPanelOpen, setIsLeftPanelOpen] = useState(false);

  const [quizSettings, setQuizSettings] = useState({
    count: 3,
    time: 10,
  });

  const renderLeftComponent = () => {
    switch (leftComponent) {
      case "LeaderBoard":
        return (
          <LeaderBoard
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );

      case "Welcome":
        return (
          <Welcome
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );

      default:
        return null;
    }
  };

  const renderRightComponent = () => {
    switch (rightComponent) {
      case "AvailableQuiz":
        return (
          <AvailableQuiz
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "AboutUs":
        return (
          <AboutUs
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "Profile":
        return (
          <Profile
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "SignUp":
        return (
          <SignUp
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "Login":
        return (
          <Login
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "Join":
        return (
          <Join
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "BroadCast":
        return (
          <BroadCast
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "ReceiveMsg":
        return (
          <ReceiveMsg
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      case "RoomKey":
        return (
          <RoomKey
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
            setMessage={setMessage}
            setError={setError}
          />
        );
      case "Qsettings":
        return (
          <Qsettings
            setRightComponent={(component, settings) => {
              setRightComponent(component);
              if (settings) {
                setQuizSettings(settings);
              }
            }}
            setLeftComponent={setLeftComponent}
          />
        );
      case "EnteredQuiz":
        return (
          <EnteredQuiz
            count={quizSettings.count}
            time={quizSettings.time}
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
            //startSession={() => setSessionStarted(true)}
          />
        );

      case "Qdisplay":
        return (
          <Qdisplay
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
      default:
        return (
          <Join
            setRightComponent={setRightComponent}
            setLeftComponent={setLeftComponent}
          />
        );
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div
      className="bg-animated-gradien-1 flex flex-col items-center justify-center h-screen"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <MobileOrientationPopup />
      
      <ul className="circles">
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
      </ul>

      {/* Large Floating Card */}
      <div className="z-10 pd-1 w-11/12 md:w-4/5 lg:w-5/6 h-[90%] bg-nilphyx-secondary rounded-2xl nilphyx-shadow-lg border border-nilphyx-border relative">
        {error && message && <ErrorNotify errorMsg={message}/>}
        {!error && message && <SuccessNotify successMsg={message} />}
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsLeftPanelOpen(true)}
          className="md:hidden absolute top-4 left-4 z-50 bg-nilphyx-primary text-nilphyx-secondary p-3 rounded-xl shadow-lg hover:bg-nilphyx-burnt-umber transition-all duration-200 nilphyx-mobile-button"
          aria-label="Open menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="flex h-full relative">
          {/* Left Half - Responsive */}
          <div
            className={`
              ${isLeftPanelOpen ? 'translate-x-0' : '-translate-x-full'} 
              md:translate-x-0
              fixed md:relative 
              top-0 left-0 
              w-4/5 md:w-2/5 
              h-full 
              flex items-center justify-center 
              bg-nilphyx-secondary md:bg-transparent
              rounded-bl-2xl rounded-tl-2xl
              transition-transform duration-300 ease-in-out
              z-40 md:z-auto
            `}
            style={{
              backgroundSize: "cover",
              backgroundPosition: "center",
              maxHeight: "100%",
              overflow: "hidden",
            }}
          >
            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsLeftPanelOpen(false)}
              className="md:hidden absolute top-4 right-4 z-50 bg-nilphyx-primary text-nilphyx-secondary p-3 rounded-xl shadow-lg hover:bg-nilphyx-burnt-umber transition-all duration-200 nilphyx-mobile-button"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="absolute inset-0 z-0">
              <div className="area">
                <ul className="circles">
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                </ul>
              </div>
            </div>
            <div className="z-10 block w-4/5 h-full flex items-center justify-center">
              {renderLeftComponent()}
            </div>
          </div>

          {/* Mobile Overlay */}
          {isLeftPanelOpen && (
            <div 
              className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
              onClick={() => setIsLeftPanelOpen(false)}
            />
          )}

          {/* Right Half */}
          <div className="w-full md:w-3/5 h-full flex flex-col bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/hero-pattern.svg')]">
            {/* Top Navbar */}
            <div className="w-full flex items-start justify-between p-4 pt-16 md:pt-4">
              <NavBar
                setRightComponent={setRightComponent}
                setLeftComponent={setLeftComponent}
              />
            </div>

            {/* Content Area */}
            <div
              className="flex-grow flex items-center justify-center p-1"
              style={{
                maxHeight: "90%",
                overflow: "auto",
              }}
            >
              {renderRightComponent()}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full p-1 text-center">
        <p className="text-nilphyx-secondary font-small font-bold">
          © {currentYear}{" "}
          <span className="font-semibold text-nilphyx-primary">Nilphyx Quizzer</span>{" "}
          - by the cloud service provider, Nilphyx.
        </p>
      </footer>

    </div>
  );
}
