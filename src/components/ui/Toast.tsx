import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ToastProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message?: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  isOpen,
  onClose,
  title,
  message,
  type = 'success',
  duration = 4000,
}) => {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-[#C6FF3D]" />,
    error: <AlertCircle className="w-5 h-5 text-[#FF5A4E]" />,
    info: <Info className="w-5 h-5 text-[#19D3C5]" />,
  };

  const borderColors = {
    success: 'border-[#C6FF3D]/30 bg-[#C6FF3D]/10',
    error: 'border-[#FF5A4E]/30 bg-[#FF5A4E]/10',
    info: 'border-[#19D3C5]/30 bg-[#19D3C5]/10',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm w-full"
        >
          <div className={`glass-panel p-4 rounded-2xl border ${borderColors[type]} shadow-2xl flex items-start gap-3 backdrop-blur-xl`}>
            <div className="shrink-0 mt-0.5">{icons[type as keyof typeof icons]}</div>
            <div className="flex-1">
              <h5 className="font-semibold text-sm font-heading text-[#FFF4E0]">{title}</h5>
              {message && <p className="text-xs text-[#FFF4E0]/70 mt-1">{message}</p>}
            </div>
            <button
              onClick={onClose}
              className="text-[#FFF4E0]/50 hover:text-[#FFF4E0] transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
