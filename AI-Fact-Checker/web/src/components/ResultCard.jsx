import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, ExternalLink } from 'lucide-react';

export default function ResultCard({ result, index }) {
  const isVerified = result.status === 'VERIFIED';
  const isFalse = result.status === 'FALSE';
  const isInaccurate = result.status === 'INACCURATE';

  const statusConfig = {
    VERIFIED: {
      gradient: 'from-green-600 to-emerald-600',
      border: 'border-green-500/30',
      shadow: 'shadow-green-500/15',
      iconBg: 'bg-green-500/20',
      icon: <CheckCircle className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-green-400" />,
    },
    FALSE: {
      gradient: 'from-red-600 to-rose-600',
      border: 'border-red-500/30',
      shadow: 'shadow-red-500/15',
      iconBg: 'bg-red-500/20',
      icon: <XCircle className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-red-400" />,
    },
    INACCURATE: {
      gradient: 'from-amber-600 to-orange-600',
      border: 'border-amber-500/30',
      shadow: 'shadow-amber-500/15',
      iconBg: 'bg-amber-500/20',
      icon: <AlertTriangle className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-amber-400" />,
    },
  };

  const config = statusConfig[result.status] || statusConfig.INACCURATE;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      {/* Glow effect on hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${config.gradient} rounded-xl opacity-0 group-hover:opacity-15 blur-lg transition-opacity duration-500`}></div>
      
      <div className={`relative p-4 sm:p-5 md:p-6 rounded-xl border ${config.border} bg-slate-900/50 backdrop-blur-md shadow-lg ${config.shadow} transition-all duration-300 group-hover:shadow-xl`}>
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Status Icon */}
          <div className="flex-shrink-0 mt-0.5">
            <div className={`p-2 sm:p-2.5 rounded-lg ${config.iconBg} backdrop-blur-sm border border-white/10`}>
              {config.icon}
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            {/* Claim Text */}
            <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-2.5 sm:mb-3 break-words leading-relaxed">
              "{result.claim}"
            </h3>
            
            {/* Status Badge */}
            <div className="mb-3 sm:mb-4">
              <span className={`inline-flex items-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg bg-gradient-to-r ${config.gradient} text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-lg ${config.shadow}`}>
                {result.status}
              </span>
            </div>

            {/* Explanation and Correct Info */}
            <div className="space-y-2.5 sm:space-y-3">
              <div className="p-3 sm:p-4 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/50 transition-colors">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="w-0.5 h-3 bg-gradient-to-b from-purple-500 to-violet-600 rounded-full"></div>
                  <h4 className="text-[10px] sm:text-xs font-bold text-purple-400 uppercase tracking-wider">Explanation</h4>
                </div>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed break-words">{result.explanation}</p>
              </div>
              
              {!isVerified && result.correct_info && (
                <div className="p-3 sm:p-4 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/50 transition-colors">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <div className="w-0.5 h-3 bg-gradient-to-b from-purple-500 to-violet-600 rounded-full"></div>
                    <h4 className="text-[10px] sm:text-xs font-bold text-purple-400 uppercase tracking-wider">Correct Information</h4>
                  </div>
                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed break-words">{result.correct_info}</p>
                </div>
              )}
            </div>

            {/* Sources */}
            {result.sources && result.sources.length > 0 && (
              <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-slate-700/50">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <svg className="w-3.5 h-3.5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  <h4 className="text-[10px] sm:text-xs font-bold text-purple-400 uppercase tracking-wider">Sources</h4>
                </div>
                <ul className="space-y-1.5 sm:space-y-2">
                  {result.sources.map((source, i) => (
                    <li key={i} className="break-words">
                      <a 
                        href={source.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group/link inline-flex items-start gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition-colors p-1.5 rounded-lg hover:bg-slate-800/50"
                      >
                        <ExternalLink className="w-3 h-3 flex-shrink-0 mt-0.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                        <span className="break-all line-clamp-2 font-medium">{source.title || source.url}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
