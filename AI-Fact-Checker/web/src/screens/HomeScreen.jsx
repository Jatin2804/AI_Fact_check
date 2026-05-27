import React, { useState } from 'react';
import UploadSection from '../components/UploadSection';
import ResultCard from '../components/ResultCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { verifyPDF } from '../services/factCheckService';

export default function HomeScreen() {
  const [results, setResults] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleUpload = async (file) => {
    setIsUploading(true);
    setError(null);
    setResults([]);
    setUploadedFile(file);

    console.log(' Starting file upload:', file.name);

    try {
      console.log(' Sending request to verify PDF...');
      const data = await verifyPDF(file);

      console.log('Response received:', data);

      if (data.success) {
        console.log(` Successfully verified ${data.results.length} claims`);
        setResults(data.results);
      } else {
        const errorMsg = data.error || 'An error occurred during verification.';
        console.error(' Verification failed:', errorMsg);
        setError(errorMsg);
      }
    } catch (err) {
      console.error(' Upload error:', err);
      console.error('Error details:', {
        message: err.message,
        status: err.status,
        data: err.data
      });
      
      // User-friendly error messages
      let userMessage = 'Something went wrong. Please try again.';
      
      if (err.status === 500) {
        userMessage = 'Server error occurred. Please check if the API keys are configured correctly.';
      } else if (err.status === 401) {
        userMessage = 'Authentication failed. Please check API credentials.';
      } else if (err.status === 413) {
        userMessage = 'File is too large. Please upload a smaller PDF.';
      } else if (err.message?.includes('Network Error') || err.message?.includes('connect')) {
        userMessage = 'Cannot connect to server. Please ensure the backend is running.';
      } else if (err.message) {
        userMessage = err.message;
      }
      
      setError(userMessage);
    } finally {
      setIsUploading(false);
      console.log('🏁 Upload process completed');
    }
  };

  const handleRetry = () => {
    if (uploadedFile) {
      handleUpload(uploadedFile);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden text-slate-100 font-sans selection:bg-purple-500/30">
      {/* Background with violet gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#7c3aed] via-[#6d28d9] to-[#5b21b6]">
        {/* Subtle overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/40"></div>
        {/* Noise texture overlay for depth */}
        <div className="absolute inset-0 opacity-[0.015] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-12 lg:py-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <header className="mb-8 sm:mb-10 md:mb-12 text-center">
            <div className="flex flex-col items-center mb-6 sm:mb-8">
              <div className="relative group mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-1.5">
                  AI Fact-Checker
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 font-medium">Powered by Advanced AI Technology</p>
              </div>
            </div>
            <div className="max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                Upload a PDF document to automatically extract factual claims and verify them against live, real-world data using state-of-the-art AI models.
              </p>
            </div>
          </header>

          {/* Main Content */}
          <main>
            <div className="mb-8 sm:mb-10 md:mb-12">
              <UploadSection onUpload={handleUpload} isUploading={isUploading} />
              
              {/* Error Message */}
              {error && <ErrorMessage message={error} onRetry={handleRetry} />}
              
              {/* Loading State */}
              {isUploading && (
                <LoadingSpinner 
                  message="Extracting & Verifying Claims..." 
                  submessage="This may take a moment. Please wait while we analyze your document."
                />
              )}
            </div>

            {/* Results Section */}
            {!isUploading && results.length > 0 && (
              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-700/50">
                  <div>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white tracking-tight">Verification Results</h2>
                    <p className="text-xs text-slate-400 mt-0.5">AI-powered fact-checking analysis</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-4 py-2 bg-black/30 backdrop-blur-md border border-white/20 rounded-lg shadow-lg">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 font-medium">Total Claims:</span>
                        <span className="text-xl font-bold text-white">{results.length}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:gap-5">
                  {results.map((result, index) => (
                    <ResultCard key={index} result={result} index={index} />
                  ))}
                </div>
              </div>
            )}
          </main>

          {/* Footer */}
          {!isUploading && results.length === 0 && !error && (
            <footer className="mt-12 sm:mt-16 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/30 backdrop-blur-sm border border-slate-700/30">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-slate-400">System Ready</span>
              </div>
            </footer>
          )}
        </div>
      </div>
    </div>
  );
}
