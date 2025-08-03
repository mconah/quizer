import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { cleanQuestions, removeParticipant } from "@/store/Slices/participantSlice";
import { removeRoom } from "@/store/Slices/roomSlice";
import { cleanLeaderboard } from "@/store/Slices/leaderBoardSlice";

const Join = ({ setRightComponent, setLeftComponent }) => {
  const dispatch = useDispatch();

  const sendToWaiting = () => {
    dispatch(cleanQuestions());
    dispatch(removeParticipant());
    dispatch(removeRoom());
    dispatch(cleanLeaderboard());
    setRightComponent("RoomKey");
  };

  return (
    <>
    <div className="w-full max-w-xs md:max-w-sm p-4 md:p-8">
        {/* Enhanced Header */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold text-nilphyx-primary mb-2 animate-fade-in">
            🎯 Choose Your Path, Champ! 🚀
          </h3>
          <p className="text-sm nilphyx-text-muted font-medium">
            Ready to dominate? Pick your role! ⚡
          </p>
        </div>

        <ul className="grid w-full gap-4 md:grid-cols-1">
          <a onClick={() => setRightComponent("Login")}>
            <li className="group transform hover:scale-105 transition-all duration-300">
              <input
                type="radio"
                id="hosting-small"
                name="hosting"
                value="hosting-small"
                className="hidden peer"
                required
              />
              <label
                htmlFor="hosting-small"
                className="inline-flex items-center justify-between w-full p-6 bg-nilphyx-secondary nilphyx-border rounded-lg cursor-pointer 
                           hover:bg-nilphyx-accent hover:border-nilphyx-primary nilphyx-shadow hover:nilphyx-shadow-lg
                           transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl animate-gentle-bounce">🏆</div>
                  <div className="block">
                    <div className="text-lg font-bold text-nilphyx-primary">Quiz Master</div>
                    <div className="text-sm nilphyx-text-muted font-medium">Create epic quizzes & lead the battle! 🎮</div>
                  </div>
                </div>
                <svg
                  className="w-5 h-5 text-nilphyx-primary group-hover:translate-x-1 transition-transform duration-300"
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
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-nilphyx-primary to-transparent opacity-0 group-hover:opacity-5 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
              </label>
            </li>
          </a>

          <a onClick={() => sendToWaiting()}>
            <li className="group transform hover:scale-105 transition-all duration-300">
              <input
                type="radio"
                id="hosting-big"
                name="hosting"
                value="hosting-big"
                className="hidden peer"
              />
              <label
                htmlFor="hosting-big"
                className="inline-flex items-center justify-between w-full p-6 bg-nilphyx-secondary nilphyx-border rounded-lg cursor-pointer 
                           hover:bg-nilphyx-accent hover:border-nilphyx-primary nilphyx-shadow hover:nilphyx-shadow-lg
                           transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl animate-gentle-bounce" style={{animationDelay: '0.3s'}}>⚡</div>
                  <div className="block">
                    <div className="text-lg font-bold text-nilphyx-primary">Brain Warrior</div>
                    <div className="text-sm nilphyx-text-muted font-medium">Join the action & crush challenges! 🧠</div>
                  </div>
                </div>
                <svg
                  className="w-5 h-5 text-nilphyx-primary group-hover:translate-x-1 transition-transform duration-300"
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
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-nilphyx-primary to-transparent opacity-0 group-hover:opacity-5 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
              </label>
            </li>
          </a>
        </ul>

        {/* Motivational Footer */}
        <div className="text-center mt-6 p-3 bg-nilphyx-primary text-white rounded-lg">
          <p className="text-sm font-semibold">
            🎉 Every champion started with a single choice! 🎉
          </p>
        </div>
      </div>
    </>
  );
};

export default Join;
