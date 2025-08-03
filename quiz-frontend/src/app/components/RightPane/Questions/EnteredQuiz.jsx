"use client";

import React, { useState } from "react";
import API_CONFIG from "../../API";
import { useSelector, useDispatch } from "react-redux";
import { setRoom } from "@/store/Slices/roomSlice";

const EnteredQuiz = ({ count, time, setRightComponent, setLeftComponent }) => {
  const [questions, setQuestions] = useState(
    Array.from({ length: count }, () => ({
      question: "",
      answers: ["", "", "", ""],
      correct_answer: "", // Store the actual answer string
      errors: {
        question: "",
        answers: ["", "", "", ""],
        correct_answer: "",
      },
    }))
  );

  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateQuestion = (index) => {
    const currentQuestion = questions[index];
    const errors = { question: "", answers: ["", "", "", ""], correct_answer: "" };

    if (!currentQuestion.question.trim()) {
      errors.question = "🎯 Your brilliant question is waiting to be written, Champ!";
    }

    currentQuestion.answers.forEach((answer, i) => {
      if (!answer.trim()) {
        errors.answers[i] = `⚡ Option ${i + 1} needs your creative touch!`;
      }
    });

    if (!currentQuestion.correct_answer) {
      errors.correct_answer = "🏆 Don't forget to mark the winning answer, Quiz Master!";
    }

    return errors;
  };

  const validateAll = () => {
    const updatedQuestions = questions.map((q, index) => {
      return {
        ...q,
        errors: validateQuestion(index),
      };
    });

    setQuestions(updatedQuestions);

    // Check if any question has validation errors
    return !updatedQuestions.some(
      (q) =>
        q.errors.question ||
        q.errors.answers.some((error) => error) ||
        q.errors.correct_answer
    );
  };

  const handleQuestionChange = (index, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[index].question = value;
    setQuestions(updatedQuestions);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].answers[optIndex] = value;

    // Update the correct answer if it matches the changed option
    if (updatedQuestions[qIndex].correct_answer === updatedQuestions[qIndex].answers[optIndex]) {
      updatedQuestions[qIndex].correct_answer = value;
    }

    setQuestions(updatedQuestions);
  };

  const handleCorrectAnswerChange = (qIndex, optIndex) => {
    const updatedQuestions = [...questions];
    updatedQuestions[qIndex].correct_answer =
      updatedQuestions[qIndex].answers[optIndex];
    setQuestions(updatedQuestions);
  };

  const handleSubmit = async () => {
    if (!validateAll()) {
      // More encouraging error message
      alert("🎯 Almost there, Quiz Master! Just fix a few details and you'll be ready to launch! 💪");
      return;
    }

    setIsSubmitting(true); // Set submitting state to true
    const END_POINT = process.env.NEXT_PUBLIC_BACKEND_URL + API_CONFIG.addQuiz;

    try {
      const response = await fetch(END_POINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          user_id: user["user_id"],
          time: time, 
          questions: questions,
        }),
      });

      const responseData = await response.json();

      if (response.ok) {
        dispatch(setRoom(responseData["room_key"]));
        setRightComponent("BroadCast");
        setLeftComponent("LeaderBoard");
      } else {
        alert("🚀 Oops! Let's try that again, Champ! Your quiz is too good to give up on! 💪");
      }
    } catch (error) {
      console.error("Error submitting quiz:", error);
      alert("🎯 Technical timeout! But don't worry, Quiz Master - try again and let's get this launched! ⚡");
    } finally {
      setIsSubmitting(false); // Reset submitting state
    }
  };

  return (
    <div className="relative p-4 w-full max-w-2xl">
      {/* Motivational Header */}
      <div className="text-center mb-6 p-4 bg-nilphyx-secondary rounded-lg nilphyx-border">
        <h2 className="text-2xl font-black text-nilphyx-primary mb-2">
          🎯 Quiz Master Mode Activated! 🎯
        </h2>
        <p className="text-nilphyx-text-muted font-medium">
          Time to create something <span className="font-bold text-nilphyx-primary">AMAZING</span>, Champ! 🏆
        </p>
      </div>

      <div className="relative rounded-lg border-2 nilphyx-border overflow-y-auto max-h-[35rem] bg-nilphyx-secondary">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-nilphyx-primary">
              🚀 Build Your Epic Quiz
            </h3>
            <div className="bg-nilphyx-primary text-white px-3 py-1 rounded-full text-sm font-bold">
              💡 {questions.length} Questions
            </div>
          </div>
          
          <div className="text-center mb-4 p-3 bg-white rounded-lg nilphyx-border">
            <p className="text-sm text-nilphyx-primary font-semibold">
              ⚡ Pro Tip: Each question you create makes you a better Quizzer! 🧠✨
            </p>
          </div>
        </div>
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="mb-6 p-4 bg-white rounded-lg nilphyx-border nilphyx-shadow">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-nilphyx-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                {qIndex + 1}
              </div>
              <span className="font-bold text-nilphyx-primary">
                🔥 Question Power-Up #{qIndex + 1}
              </span>
            </div>
            
            <div className="flex flex-wrap justify-center items-center">
              <label className="block text-sm font-medium mb-2 text-nilphyx-primary">
                💭 Your Brilliant Question:
              </label>
              <input
                type="text"
                value={q.question}
                onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                className="nilphyx-input w-full focus:ring-2 focus:ring-nilphyx-primary transition-all duration-300"
                placeholder="✨ Craft your mind-bending question here, Champ!"
                required
              />
              {q.errors.question && (
                <span className="text-red-500 text-sm">{q.errors.question}</span>
              )}
            </div>
            
            <div className="mt-4">
              <p className="text-sm font-semibold text-nilphyx-primary mb-2">
                🎯 Choose Your Answer Arsenal:
              </p>
              {q.answers.map((option, optIndex) => (
                <div
                  key={optIndex}
                  className="mt-2 flex flex-wrap items-center justify-between bg-nilphyx-accent rounded-lg p-2"
                >
                  <label className="ml-2 flex items-center">
                    <input
                      type="radio"
                      name={`correct-${qIndex}`}
                      checked={q.correct_answer === option}
                      onChange={() => handleCorrectAnswerChange(qIndex, optIndex)}
                      className="w-4 h-4 text-nilphyx-primary focus:ring-nilphyx-primary"
                    />
                    <span className="ml-2 text-sm font-medium text-nilphyx-primary">
                      {optIndex === 0 && "🎯"} {optIndex === 1 && "⚡"} {optIndex === 2 && "💫"} {optIndex === 3 && "🚀"}
                    </span>
                  </label>
                  <input
                    type="text"
                    value={option}
                    onChange={(e) =>
                      handleOptionChange(qIndex, optIndex, e.target.value)
                    }
                    className="nilphyx-input w-[85%] text-sm"
                    placeholder={`Option ${optIndex + 1} - Make it count! 💪`}
                    required
                  />
                  {q.errors.answers[optIndex] && (
                    <span className="text-red-500 text-sm">
                      {q.errors.answers[optIndex]}
                    </span>
                  )}
                </div>
              ))}
              {q.errors.correct_answer && (
                <span className="text-red-500 text-sm">{q.errors.correct_answer}</span>
              )}
            </div>
            
            {qIndex === questions.length - 1 && (
              <div className="mt-4 text-center p-2 bg-nilphyx-primary text-white rounded-lg">
                <p className="text-sm font-bold">
                  🎉 Last question, Quiz Master! You're almost there! 🏁
                </p>
              </div>
            )}
          </div>
        ))}
        {/* Motivational Progress Section */}
        <div className="p-4 bg-white rounded-lg nilphyx-border nilphyx-shadow mb-4">
          <div className="text-center">
            <h4 className="font-bold text-nilphyx-primary mb-2">
              🎊 Quiz Creation Complete, Champ! 🎊
            </h4>
            <p className="text-sm nilphyx-text-muted mb-3">
              You've crafted <span className="font-bold text-nilphyx-primary">{questions.length} brilliant questions</span>! 
              Time to unleash your masterpiece! 🚀
            </p>
            <div className="flex justify-center gap-4 text-sm font-semibold">
              <span className="text-nilphyx-primary">🏆 Quiz Master</span>
              <span className="text-nilphyx-primary">⚡ Question Creator</span>
              <span className="text-nilphyx-primary">🧠 Knowledge Builder</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center p-4">
          <button 
            className="flex items-center gap-2 p-3 bg-white nilphyx-border text-nilphyx-primary rounded-lg hover:bg-nilphyx-accent transition-all duration-300 hover:scale-105"
            onClick={() => setRightComponent("Qsettings")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18"
              />
            </svg>
            <span className="font-semibold">Back to Settings</span>
          </button>
          
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`group relative overflow-hidden font-bold rounded-lg text-sm px-6 py-3 transition-all duration-300 ${
              isSubmitting
                ? "bg-nilphyx-primary text-white transform scale-95"
                : "bg-nilphyx-primary hover:bg-nilphyx-accent text-white hover:text-nilphyx-primary transform hover:scale-105 nilphyx-shadow-lg hover:nilphyx-shadow"
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <svg
                  aria-hidden="true"
                  role="status"
                  className="inline w-4 h-4 text-white animate-spin"
                  viewBox="0 0 100 101"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                    fill="#E5E7EB"
                  />
                  <path
                    d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                    fill="currentColor"
                  />
                </svg>
                <span>🚀 Launching Quiz...</span>
              </div>
            ) : (
              <span className="flex items-center gap-2">
                🎯 <span>Launch Quiz!</span>
              </span>
            )}
            {!isSubmitting && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
            )}
          </button>
        </div>
      </div>
      
      {/* Bottom Motivational Message */}
      <div className="mt-4 text-center p-3 bg-nilphyx-primary text-white rounded-lg">
        <p className="text-sm font-bold">
          🔥 Ready to become the Ultimate Quiz Host? Your players will love this! 🎉
        </p>
      </div>
    </div>
  );
};

export default EnteredQuiz;
