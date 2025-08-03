import React, { useState, useEffect } from "react";

const ErrorNotify = ({ errorMsg }) => {
  const [visible, setVisible] = useState(true); // State to control visibility
  const [timer, setTimer] = useState(10); // Countdown timer (6 seconds)

  // Countdown and auto-delete logic
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval); // Cleanup on component unmount or re-render
    } else {
      setVisible(false); // Auto-delete after 6 seconds
    }
  }, [timer]);

  if (!visible) {
    return null; // Don't render if not visible
  }

  return (
    <div
      id="toast-warning"
      className="error-border-1 fixed top-8 left-1/2 transform -translate-x-1/2 flex items-center w-full max-w-xs p-4 text-nilphyx-primary bg-nilphyx-secondary rounded-lg nilphyx-shadow z-50"
      role="alert"
    >
      <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 text-nilphyx-secondary bg-nilphyx-burnt-umber rounded-lg">
        <svg
          className="w-5 h-5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM10 15a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm1-4a1 1 0 0 1-2 0V6a1 1 0 0 1 2 0v5Z" />
        </svg>
        <span className="sr-only">Warning icon</span>
      </div>
      <div className="ms-3 text-sm font-normal">
        <span className="text-nilphyx-primary">{errorMsg}</span>{" "}
        <span className="text-xs text-nilphyx-secondary">({timer}s remaining)</span>
      </div>
      <button
        type="button"
        className="ms-auto -mx-1.5 -my-1.5 bg-nilphyx-secondary text-nilphyx-secondary hover:text-nilphyx-primary rounded-lg focus:ring-2 focus:ring-nilphyx-burnt-umber p-1.5 hover:bg-nilphyx-accent inline-flex items-center justify-center h-8 w-8"
        aria-label="Close"
        onClick={() => setVisible(false)} // Close notification on click
      >
        <span className="sr-only">Close</span>
        <svg
          className="w-3 h-3"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 14 14"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
          />
        </svg>
      </button>
    </div>
  );
};

export default ErrorNotify;
