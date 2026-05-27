import React, { useCallback, useState } from 'react';
import { UploadCloud, File, Loader2 } from 'lucide-react';

export default function UploadSection({ onUpload, isUploading }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type === 'application/pdf') {
      setSelectedFile(file);
    } else {
      alert('Please upload a valid PDF file.');
    }
  };

  const submitFile = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-2 sm:px-0">
      {/* Upload Card */}
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl opacity-0 group-hover:opacity-15 blur-lg transition-opacity duration-500"></div>
        
        <div 
          className={`relative flex flex-col items-center justify-center w-full h-48 sm:h-52 md:h-56 border-2 border-dashed rounded-xl transition-all duration-300 ease-in-out backdrop-blur-md ${
            isUploading 
              ? 'border-slate-600/30 bg-slate-900/30 cursor-not-allowed' 
              : dragActive 
                ? 'border-purple-400 bg-purple-500/20 shadow-xl shadow-purple-500/20 scale-[1.01]' 
                : 'border-slate-600/40 bg-slate-900/40 hover:bg-slate-900/50 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-500/10 active:bg-slate-900/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            accept=".pdf" 
            onChange={handleChange} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            disabled={isUploading}
          />
          
          {selectedFile && !isUploading ? (
            <div className="flex flex-col items-center px-6">
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl blur-lg opacity-40"></div>
                <div className="relative p-3 rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 shadow-xl">
                  <File className="w-8 h-8 sm:w-9 sm:h-9 text-white" />
                </div>
              </div>
              <p className="text-sm sm:text-base font-bold text-white text-center break-all line-clamp-2 mb-1.5">{selectedFile.name}</p>
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <span>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            </div>
          ) : !isUploading ? (
            <div className="flex flex-col items-center px-6">
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-purple-500/20 rounded-xl blur-xl"></div>
                <div className="relative p-3 rounded-xl bg-slate-700/40 backdrop-blur-sm border border-slate-600/50">
                  <UploadCloud className="w-10 h-10 sm:w-11 sm:h-11 text-purple-400" />
                </div>
              </div>
              <p className="text-base sm:text-lg font-bold text-white text-center mb-1">Drop your PDF here</p>
              <p className="text-xs text-slate-400 text-center">or click to browse • Maximum 10MB</p>
            </div>
          ) : (
            <div className="flex flex-col items-center opacity-60 px-6">
              <div className="p-3 rounded-xl bg-slate-700/40 backdrop-blur-sm mb-3">
                <UploadCloud className="w-10 h-10 sm:w-11 sm:h-11 text-slate-400 animate-pulse" />
              </div>
              <p className="text-sm text-slate-300 font-semibold">Processing...</p>
            </div>
          )}
        </div>
      </div>

      {/* Verify Button */}
      {selectedFile && !isUploading && (
        <div className="mt-5 sm:mt-6 flex justify-center">
          <button 
            onClick={submitFile}
            className="group relative w-full sm:w-auto cursor-pointer"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative px-6 sm:px-10 py-2.5 sm:py-3 bg-black/30 backdrop-blur-md border border-white/20 hover:bg-black/40 text-white text-sm sm:text-base rounded-lg font-bold shadow-xl shadow-purple-500/20 transition-all transform group-hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Verify Document</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
