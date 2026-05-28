import React, { useState, useEffect } from 'react';

const Toast = ({ message, type, duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500 text-white border-green-600';
      case 'error':
        return 'bg-red-500 text-white border-red-600';
      case 'info':
        return 'bg-blue-500 text-white border-blue-600';
      case 'warning':
        return 'bg-yellow-500 text-white border-yellow-600';
      default:
        return 'bg-gray-500 text-white border-gray-600';
    }
  };

  const getToastIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'info':
        return 'ℹ️';
      case 'warning':
        return '⚠️';
      default:
        return '📢';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 animate-pulse">
      <div className={`max-w-sm w-full ${getToastStyles()} shadow-lg rounded-lg p-4 mb-4 flex items-center space-x-3`}>
        <div className="flex-shrink-0">
          <span className="text-lg">{getToastIcon()}</span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            if (onClose) onClose();
          }}
          className="flex-shrink-0 ml-4 text-white hover:text-gray-200 transition-colors duration-200"
          aria-label="Close"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 10.586l4.293 4.293a1 1 0 001.414 0L10 11.414l-4.293 4.293a1 1 0 00-1.414 0L5.586 11.414a1 1 0 00-1.414-1.414l4.293-4.293a1 1 0 001.414 1.414L10 9.586l4.293-4.293a1 1 0 001.414 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Global toast container and manager
let toastContainer = null;

export const showToast = (message, type = 'info', duration = 3000) => {
  // Create container if it doesn't exist
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed top-0 right-0 z-50 p-4 space-y-2';
    document.body.appendChild(toastContainer);
  }

  // Create toast element
  const toastElement = document.createElement('div');
  const toastId = `toast-${Date.now()}`;
  toastElement.id = toastId;
  
  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500 text-white border-green-600';
      case 'error':
        return 'bg-red-500 text-white border-red-600';
      case 'info':
        return 'bg-blue-500 text-white border-blue-600';
      case 'warning':
        return 'bg-yellow-500 text-white border-yellow-600';
      default:
        return 'bg-gray-500 text-white border-gray-600';
    }
  };

  const getToastIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'info':
        return 'ℹ️';
      case 'warning':
        return '⚠️';
      default:
        return '📢';
    }
  };

  toastElement.innerHTML = `
    <div class="max-w-sm w-full ${getToastStyles()} shadow-lg rounded-lg p-4 mb-4 flex items-center space-x-3 animate-pulse">
      <div class="flex-shrink-0">
        <span class="text-lg">${getToastIcon()}</span>
      </div>
      <div class="flex-1">
        <p class="text-sm font-medium">${message}</p>
      </div>
      <button
        onclick="document.getElementById('${toastId}').remove()"
        class="flex-shrink-0 ml-4 text-white hover:text-gray-200 transition-colors duration-200"
        aria-label="Close"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 10.586l4.293 4.293a1 1 0 001.414 0L10 11.414l-4.293 4.293a1 1 0 00-1.414 0L5.586 11.414a1 1 0 00-1.414-1.414l4.293-4.293a1 1 0 001.414 1.414L10 9.586l4.293-4.293a1 1 0 001.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  `;

  // Prevent duplicate toasts with the same message and type
  const existingToasts = Array.from(toastContainer.children || []);
  const duplicateToast = existingToasts.some((child) => {
    return child.dataset?.toastMessage === message && child.dataset?.toastType === type;
  });

  if (duplicateToast) {
    return;
  }

  toastElement.dataset.toastMessage = message;
  toastElement.dataset.toastType = type;
  toastContainer.appendChild(toastElement);

  // Auto remove after duration
  setTimeout(() => {
    const element = document.getElementById(toastId);
    if (element) {
      element.remove();
    }
  }, duration);
};

export default Toast;
