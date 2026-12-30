import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const ToastNotification = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    if (!message || !onClose) return undefined;
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className="theme-ink fixed top-24 right-4 sm:right-6 z-[350] max-w-[calc(100vw-2rem)] sm:max-w-md animate-fadeIn"
    >
      <div
        className={`flex items-center gap-3 px-5 py-3.5 border ${
          type === 'error'
            ? 'border-red-700/70 text-red-50 bg-red-950'
            : 'border-accent/40 text-fg bg-canvas'
        }`}
      >
        {type === 'error' ? (
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
        ) : (
          <CheckCircle className="w-5 h-5 text-accent-soft shrink-0" />
        )}
        <span className="text-[15px] font-medium">{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-full text-muted hover:text-fg transition-colors cursor-pointer shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ToastNotification;
