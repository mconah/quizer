"use client";

import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { removeParticipant, cleanQuestions } from "@/store/Slices/participantSlice";
import { removeRoom } from "@/store/Slices/roomSlice";
import API_CONFIG from "../../API";

const Qdisplay = ({ setRightComponent, setLeftComponent }) => {
  const dispatch = useDispatch();
  const { questions, participant } = useSelector((state) => ({
    questions: state.participant.Questions,
    participant: state.participant.Participant,
  }));

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState(false);
  const [motivationalMessage, setMotivationalMessage] = useState("");

  useEffect(() => {
    if (!Array.isArray(questions) || questions.length === 0 || quizCompleted) return;

    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;
    
    setTimeLeft(currentQuestion.time);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitAnswer(true); // Auto-submit when time runs out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, questions, quizCompleted]);

  //logic
  const handleSubmitAnswer = async (isTimeOut = false) => {
    if (!isTimeOut && !selectedAnswer) return;
  
    if (!questions || !questions[currentQuestionIndex]) {
      setError("Question not found");
      return;
    }
    
    const currentQuestion = questions[currentQuestionIndex];
    const totalTime = currentQuestion.time;
    const timeTaken = totalTime - timeLeft; // Calculate time taken to answer
  
    const isCorrect = !isTimeOut && selectedAnswer === currentQuestion.correct_answer;
    setIsCorrectAnswer(isCorrect);
  
    // Show immediate feedback with motivational messages
    const getMotivationalMessage = () => {
      if (isTimeOut) return "⏰ Time's up! Stay focused for the next one! 💪";
      if (isCorrect) {
        const messages = [
          "🎯 PERFECT! You're on fire! 🔥",
          "🌟 BRILLIANT! Keep this momentum going! ⚡",
          "🎉 OUTSTANDING! Your brain is in top gear! 🧠",
          "💎 EXCELLENT! You're crushing it! 🚀",
          "⭐ FANTASTIC! Nothing can stop you now! 💫"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      } else {
        const messages = [
          "🌱 Learning moment! You're getting stronger! 💪",
          "🎯 Close one! Your next shot will be even better! ✨",
          "🚀 Every mistake is progress! Keep going! 📈",
          "💡 That's how champions learn! Onwards! 🏆",
          "🔥 Shake it off! Your comeback starts now! ⚡"
        ];
        return messages[Math.floor(Math.random() * messages.length)];
      }
    };

    setMotivationalMessage(getMotivationalMessage());
    setShowAnswerFeedback(true);
  
    // Updated scoring logic
    const pointsEarned = isCorrect ? Math.round(100 * (1 - timeTaken / totalTime)) : 0;
  
    const newScore = score + pointsEarned; // Explicitly calculate the new score
  
    const payload = {
      id: participant.id,
      room_key: participant.room_key,
      name: participant.name,
      score: newScore, // Use the calculated score
    };
  
    try {
      await submitScore(payload); // Submit the calculated score
      setScore(newScore); // Update the score state after submission
  
      setAnswerSubmitted(true);
  
      setTimeout(() => {
        setShowAnswerFeedback(false);
        if (currentQuestionIndex < questions.length - 1) {
          goToNextQuestion();
        } else {
          setQuizCompleted(true);
        }
      }, 2500);
    } catch (err) {
      setError("Failed to submit score. Please try again.");
      setShowAnswerFeedback(false);
    }
  };
  

  const submitScore = async (payload) => {
    const END_POINT = `${process.env.NEXT_PUBLIC_BACKEND_URL}${API_CONFIG.updateScore}`;

    const response = await fetch(END_POINT, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Score submission failed: ${response.statusText}`);
    }

    dispatch({ type: "participant/updateScore", payload });
  };

  const goToNextQuestion = () => {
    setAnswerSubmitted(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex((prev) => prev + 1);
    setMotivationalMessage("");
    setShowAnswerFeedback(false);
  };

  if (!Array.isArray(questions) || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-nilphyx-secondary rounded-xl nilphyx-border nilphyx-shadow-lg">
        <div className="text-6xl mb-4 animate-bounce">🧠</div>
        <h3 className="text-xl font-bold text-nilphyx-primary mb-2">Getting your questions ready...</h3>
        <p className="text-nilphyx-text-muted text-center">
          We're preparing an amazing quiz experience for you! 🚀
        </p>
        <div className="mt-4 flex gap-2">
          <div className="w-3 h-3 bg-nilphyx-primary rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
          <div className="w-3 h-3 bg-nilphyx-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          <div className="w-3 h-3 bg-nilphyx-primary rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    );
  }

  const resetParticipant = () => {
    dispatch(removeParticipant());
    dispatch(cleanQuestions());
    dispatch(removeRoom());
    setRightComponent("Join");
  };

  if (quizCompleted) {
    const getScoreMessage = () => {
      const percentage = (score / (questions.length * 100)) * 100;
      if (percentage >= 90) return "🏆 LEGENDARY PERFORMANCE! 🏆";
      if (percentage >= 80) return "🌟 OUTSTANDING WORK! 🌟";
      if (percentage >= 70) return "🚀 GREAT JOB! 🚀";
      if (percentage >= 60) return "💪 WELL DONE! 💪";
      return "⭐ KEEP GROWING! ⭐";
    };

    const getEncouragementText = () => {
      const percentage = (score / (questions.length * 100)) * 100;
      if (percentage >= 90) return "You've mastered this quiz! Ready for the next challenge? 🚀";
      if (percentage >= 80) return "Impressive knowledge! You're becoming unstoppable! ⚡";
      if (percentage >= 70) return "Strong performance! Your brain is leveling up! 🧠";
      if (percentage >= 60) return "Good progress, keep it up! 💫";
      return "Every quiz makes you stronger! 🌱";
    };

    const getBadgeEmoji = () => {
      const percentage = (score / (questions.length * 100)) * 100;
      if (percentage >= 90) return "🏆";
      if (percentage >= 80) return "🥇";
      if (percentage >= 70) return "🥈";
      if (percentage >= 60) return "🥉";
      return "🌟";
    };

    return (
      <div className="text-center p-8 rounded-xl bg-nilphyx-secondary border-2 nilphyx-border nilphyx-shadow-lg relative overflow-hidden">
        {/* Celebration animation overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 left-4 text-2xl opacity-70 animate-bounce" style={{animationDelay: '0s'}}>✨</div>
          <div className="absolute top-8 right-6 text-xl opacity-60 animate-bounce" style={{animationDelay: '0.5s'}}>💫</div>
          <div className="absolute bottom-10 left-8 text-lg opacity-50 animate-bounce" style={{animationDelay: '1s'}}>⭐</div>
          <div className="absolute bottom-6 right-4 text-2xl opacity-60 animate-bounce" style={{animationDelay: '1.5s'}}>🎊</div>
        </div>

        <div className="relative z-10 mb-6">
          <div className="text-8xl mb-4 animate-pulse transform hover:scale-110 transition-transform duration-300">
            {getBadgeEmoji()}
          </div>
          <h2 className="text-3xl font-black text-nilphyx-primary mb-2 tracking-tight">
            {getScoreMessage()}
          </h2>
          <p className="text-lg nilphyx-text-muted font-medium mb-4">
            {getEncouragementText()}
          </p>
        </div>
        
        <div className="bg-white rounded-lg p-6 mb-6 nilphyx-shadow border nilphyx-border relative">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-nilphyx-primary text-white px-4 py-1 rounded-full text-sm font-bold">
            🎯 QUIZ COMPLETE
          </div>
          <div className="mt-3">
            <p className="text-sm text-nilphyx-accent uppercase tracking-wide font-semibold mb-2">
              FINAL SCORE
            </p>
            <div className="text-6xl font-black text-nilphyx-primary mb-3 transform transition-all duration-1000 hover:scale-105">
              {score}
            </div>
            <div className="w-full bg-nilphyx-accent rounded-full h-4 mb-3 overflow-hidden">
              <div 
                className="bg-nilphyx-primary h-4 rounded-full transition-all duration-2000 ease-out relative"
                style={{ width: `${Math.min((score / (questions.length * 100)) * 100, 100)}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="nilphyx-text-muted">Accuracy:</span>
              <span className="font-bold text-nilphyx-primary text-lg">
                {Math.round((score / (questions.length * 100)) * 100)}%
              </span>
            </div>
            <div className="flex justify-between items-center text-sm mt-1">
              <span className="nilphyx-text-muted">Questions:</span>
              <span className="font-semibold text-nilphyx-primary">
                {questions.length} total
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => resetParticipant()}
            className="group relative w-full px-8 py-4 bg-nilphyx-primary text-white font-bold rounded-xl 
                       hover:bg-nilphyx-accent hover:text-nilphyx-primary transform hover:scale-105 active:scale-95
                       transition-all duration-300 ease-out nilphyx-shadow-lg hover:nilphyx-shadow
                       border-2 border-transparent hover:border-nilphyx-primary overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              🎯 <span>Take Another Quiz!</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
          </button>
          
          <div className="text-center">
            <p className="text-sm nilphyx-text-muted font-medium">
              🧠 Keep challenging yourself to unlock your potential!
            </p>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  if (!currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-nilphyx-secondary rounded-xl nilphyx-border nilphyx-shadow-lg">
        <div className="text-6xl mb-4 animate-pulse">🎯</div>
        <h3 className="text-xl font-bold text-nilphyx-primary mb-2">Loading next question...</h3>
        <p className="text-nilphyx-text-muted text-center">
          Get ready for your next challenge! 💪
        </p>
      </div>
    );
  }

  return (
    <div className="relative p-6 w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6 bg-nilphyx-secondary rounded-lg p-4 nilphyx-border">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-nilphyx-primary">Quiz Progress</span>
          <span className="text-sm nilphyx-text-muted">
            {currentQuestionIndex} of {questions.length} completed
          </span>
        </div>
        <div className="nilphyx-progress-bar">
          <div 
            className="nilphyx-progress-fill"
            style={{ width: `${(currentQuestionIndex / questions.length) * 100}%` }}
          />
        </div>
        <div className="mt-2 text-center">
          <span className="text-xs nilphyx-text-muted">
            🚀 You're doing great! Keep the momentum going! 💪
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6 p-4 bg-nilphyx-secondary rounded-lg nilphyx-border nilphyx-shadow">
        <div className="flex items-center gap-3">
          <div className="bg-nilphyx-primary text-white p-2 rounded-full">
            ⏱️
          </div>
          <div>
            <span className="block text-sm nilphyx-text-muted font-medium">Time Remaining</span>
            <div
              className={`px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
                timeLeft <= 5 
                  ? "bg-red-500 text-white animate-pulse" 
                  : timeLeft <= 10
                  ? "bg-yellow-500 text-white"
                  : "bg-nilphyx-accent text-nilphyx-primary"
              }`}
            >
              {timeLeft} seconds
            </div>
          </div>
        </div>
        <div className="text-right">
          <span className="block text-sm nilphyx-text-muted font-medium">Current Score</span>
          <div className="text-2xl font-black text-nilphyx-primary animate-score-count">
            🎯 {score}
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-xl border-2 nilphyx-border p-6 bg-nilphyx-secondary nilphyx-shadow-lg relative">
        
        {/* Motivational Feedback Overlay */}
        {showAnswerFeedback && (
          <div className={`absolute inset-0 z-20 flex items-center justify-center rounded-xl ${
            isCorrectAnswer ? 'nilphyx-success-highlight' : 'nilphyx-error-highlight'
          } animate-bounce-in`}>
            <div className="text-center p-6">
              <div className="text-6xl mb-4 animate-celebration">
                {isCorrectAnswer ? '🎉' : '💪'}
              </div>
              <h3 className="text-2xl font-black text-white mb-2">
                {motivationalMessage}
              </h3>
              <div className="text-lg font-semibold text-white opacity-90">
                {isCorrectAnswer ? 'Correct Answer!' : 'Keep Learning!'}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <div className="bg-nilphyx-primary text-white px-4 py-2 rounded-full font-bold text-sm">
            Question {currentQuestionIndex + 1} of {questions.length}
          </div>
          <div className="flex gap-1">
            {Array.from({ length: questions.length }, (_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i < currentQuestionIndex 
                    ? "bg-nilphyx-primary animate-pop-in" 
                    : i === currentQuestionIndex 
                    ? "bg-nilphyx-accent animate-pulse scale-125" 
                    : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-nilphyx-primary mb-6 leading-relaxed">
          {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.answers.map((answer, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedAnswer(answer)}
              disabled={answerSubmitted}
              className={`w-full py-4 px-6 rounded-lg text-left font-medium transition-all duration-300 transform hover:scale-[1.02] ${
                answerSubmitted
                  ? answer === currentQuestion.correct_answer
                    ? "bg-green-500 text-white nilphyx-shadow-lg animate-pulse"
                    : selectedAnswer === answer
                    ? "bg-red-500 text-white"
                    : "bg-gray-400 text-gray-600 cursor-not-allowed"
                  : selectedAnswer === answer
                  ? "bg-nilphyx-primary text-white nilphyx-shadow-lg scale-[1.02] animate-pulse-glow"
                  : "bg-white hover:bg-nilphyx-accent nilphyx-border hover:border-nilphyx-primary nilphyx-shadow hover:nilphyx-shadow-lg"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  answerSubmitted
                    ? answer === currentQuestion.correct_answer
                      ? "border-white bg-white text-green-500 animate-celebration"
                      : selectedAnswer === answer
                      ? "border-white bg-white text-red-500"
                      : "border-gray-300"
                    : selectedAnswer === answer
                    ? "border-white bg-white text-nilphyx-primary animate-pulse"
                    : "border-nilphyx-primary text-nilphyx-primary"
                }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="flex-1">{answer}</span>
                {answerSubmitted && answer === currentQuestion.correct_answer && (
                  <div className="text-white animate-pop-in">✅</div>
                )}
                {answerSubmitted && selectedAnswer === answer && answer !== currentQuestion.correct_answer && (
                  <div className="text-white animate-pop-in">❌</div>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm nilphyx-text-muted flex items-center gap-2">
            <span>💡</span>
            <span>
              {!selectedAnswer 
                ? "Select your answer to continue" 
                : answerSubmitted 
                ? "Moving to next question..." 
                : "Ready to submit your choice!"
              }
            </span>
          </div>
          <button
            disabled={!selectedAnswer || answerSubmitted}
            className="px-8 py-3 bg-nilphyx-primary hover:bg-nilphyx-accent text-white hover:text-nilphyx-primary font-bold rounded-lg 
                       disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95
                       transition-all duration-300 nilphyx-shadow-lg hover:nilphyx-shadow disabled:transform-none
                       relative overflow-hidden group"
            onClick={() => handleSubmitAnswer()}
          >
            <span className="relative z-10">
              {answerSubmitted ? "✅ Submitted" : "Submit Answer →"}
            </span>
            {!answerSubmitted && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
            )}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-4 bg-red-100 border-l-4 border-red-500 rounded-lg">
          <p className="text-red-700 font-medium">⚠️ {error}</p>
        </div>
      )}
    </div>
  );
};

export default Qdisplay;
