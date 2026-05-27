import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = 'Loading...', submessage = null }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 sm:py-12 md:py-14 px-4">
      <div className="relative mb-6">
        {/* Outer glow ring */}
        <div className="absolute inset-0 w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-violet-600 opacity-15 blur-xl animate-pulse"></div>
        </div>
        
        {/* Spinning gradient ring */}
        <div className="relative w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20">
          <div className="absolute inset-0 rounded-full border-4 border-slate-700/30"></div>
          <Loader2 className="absolute inset-0 w-full h-full text-purple-500 animate-spin" strokeWidth={2.5} />
        </div>
      </div>
      
      <div className="text-center max-w-md">
        <p className="text-base sm:text-lg font-bold text-white mb-1.5">{message}</p>
        {submessage && (
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{submessage}</p>
        )}
      </div>
      
      {/* Animated dots */}
      <div className="flex gap-1.5 mt-5">
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce shadow-lg shadow-purple-500/50" style={{ animationDelay: '0ms' }}></div>
        <div className="w-2 h-2 bg-violet-500 rounded-full animate-bounce shadow-lg shadow-violet-500/50" style={{ animationDelay: '150ms' }}></div>
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce shadow-lg shadow-purple-500/50" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}
