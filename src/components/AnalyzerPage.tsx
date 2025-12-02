import React from 'react';
import { Upload, Loader2, CheckCircle, AlertCircle, Sparkles, Clock, HelpCircle } from 'lucide-react';

interface AnalyzerPageProps {
  document: string;
  onDocumentChange: (value: string) => void;
  uploadedFileName: string;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAnalyze: () => void;
  loading: boolean;
  error: string;
  onBack: () => void;
  onToggleDarkMode: () => void;
  onShowHistory: () => void;
  onShowTour: () => void;
  darkMode: boolean;
  historyCount: number;
}

export const AnalyzerPage: React.FC<AnalyzerPageProps> = ({
  document,
  onDocumentChange,
  uploadedFileName,
  onFileUpload,
  onAnalyze,
  loading,
  error,
  onBack,
  onToggleDarkMode,
  onShowHistory,
  onShowTour,
  darkMode,
  historyCount,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-900 dark:text-white">DocGuard AI</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={onShowHistory}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-medium flex items-center gap-2 relative"
                title="View History"
              >
                <Clock className="w-5 h-5" />
                <span className="hidden sm:inline">History</span>
                {historyCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {historyCount}
                  </span>
                )}
              </button>
              <button
                onClick={onToggleDarkMode}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button
                onClick={onShowTour}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-medium flex items-center gap-2"
              >
                <HelpCircle className="w-5 h-5" />
                <span className="hidden sm:inline">Help</span>
              </button>
              <button
                onClick={onBack}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-medium"
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">Analyze your document</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Upload or paste your legal document for instant AI analysis
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 animate-scale-in">
          {/* File Upload */}
          <div id="upload-area" className="mb-6">
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl hover:border-blue-500 dark:hover:border-blue-400 transition-all cursor-pointer bg-slate-50 dark:bg-slate-900/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 group">
              {loading && !uploadedFileName ? (
                <div className="flex flex-col items-center">
                  <Loader2 className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4 animate-spin" />
                  <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
                    Extracting text...
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">This may take a moment</p>
                </div>
              ) : (
                <>
                  <div className="bg-blue-100 dark:bg-blue-900/50 p-6 rounded-full mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Drop PDF here or click to browse
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">PDF or TXT • Max 100 pages</p>
                </>
              )}
              <input
                type="file"
                className="hidden"
                accept=".pdf,.txt"
                onChange={onFileUpload}
                disabled={loading}
              />
            </label>
            {uploadedFileName && !loading && (
              <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-3 animate-slide-in">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                <div className="flex-1">
                  <p className="font-medium text-green-900 dark:text-green-300">{uploadedFileName}</p>
                  <p className="text-sm text-green-700 dark:text-green-400">Ready to analyze</p>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-white dark:bg-slate-800 text-sm text-slate-500 dark:text-slate-400 font-medium">
                or paste text
              </span>
            </div>
          </div>

          {/* Text Area */}
          <textarea
            value={document}
            onChange={(e) => onDocumentChange(e.target.value)}
            placeholder="Paste your contract, agreement, or legal document here..."
            className="w-full h-48 p-4 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none resize-none text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-all"
          />

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3 animate-slide-in">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-medium text-red-900 dark:text-red-300">Error</p>
                <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
              </div>
            </div>
          )}

          {/* Analyze Button */}
          <button
            id="analyze-button"
            onClick={onAnalyze}
            disabled={loading || !document.trim()}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-600 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg disabled:shadow-none hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing document...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze document
              </>
            )}
          </button>

          {/* Help Text */}
          <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
            Your document is analyzed securely and privately. We don't store your data.
          </p>
        </div>
      </div>
    </div>
  );
};