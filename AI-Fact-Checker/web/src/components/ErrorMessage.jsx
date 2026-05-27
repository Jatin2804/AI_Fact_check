import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry = null }) {
  return (
    <div className="mt-5 sm:mt-6 group relative">
      {/* Glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl opacity-15 blur-lg"></div>
      
      <div className="relative p-4 sm:p-5 md:p-6 rounded-xl bg-slate-900/50 backdrop-blur-md border border-red-500/30 shadow-xl shadow-red-500/15">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="flex-shrink-0 mt-0.5">
            <div className="p-2 sm:p-2.5 rounded-lg bg-red-500/20 backdrop-blur-sm border border-red-500/30">
              <AlertCircle className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-red-400" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="w-0.5 h-4 bg-gradient-to-b from-red-500 to-rose-600 rounded-full"></div>
              <h3 className="text-sm sm:text-base font-bold text-red-400">
                Something went wrong
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-red-200/90 leading-relaxed break-words mb-3">
              {message}
            </p>
            {onRetry && (
              <button
                onClick={onRetry}
                className="group/btn relative inline-flex items-center gap-1.5"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-lg blur-md opacity-40 group-hover/btn:opacity-75 transition-opacity"></div>
                <div className="relative px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white rounded-lg text-xs sm:text-sm font-bold transition-all shadow-lg shadow-red-500/30 hover:shadow-red-500/50 active:scale-95 flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
