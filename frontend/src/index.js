import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Suppress ResizeObserver error (non-critical warning from browser)
// This error occurs when ResizeObserver cannot deliver all observations in a single frame
const suppressResizeObserverError = () => {
  const errorHandler = (e) => {
    if (e.message?.includes?.('ResizeObserver loop') || 
        e.message?.includes?.('ResizeObserver loop completed')) {
      e.stopImmediatePropagation?.();
      e.preventDefault?.();
      return true;
    }
  };

  // Capture at window level
  window.addEventListener('error', errorHandler, true);
  
  // Override console.error to filter these messages
  const originalError = console.error;
  console.error = (...args) => {
    if (args[0]?.includes?.('ResizeObserver loop')) return;
    if (typeof args[0] === 'string' && args[0].includes('ResizeObserver')) return;
    originalError.apply(console, args);
  };

  // Handle unhandled rejections
  window.addEventListener('unhandledrejection', (e) => {
    if (e.reason?.message?.includes?.('ResizeObserver')) {
      e.preventDefault();
    }
  });
};

suppressResizeObserverError();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
