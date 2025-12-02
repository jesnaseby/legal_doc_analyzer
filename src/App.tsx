import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AnalyzerPage } from './components/AnalyzerPage';
import { ResultsDisplay } from './components/ResultDisplay';
import { ChatBot } from './components/ChatBot';
import { GeminiService } from './services/geminiService';
import { Analysis, ChatMessage, HistoryItem } from './types';
import {
  saveToHistory,
  getHistory,
  clearHistory,
  exportToText,
  generateShareLink,
  copyToClipboard,
} from './Utils/helpers';
import { CheckCircle, X, Copy, HelpCircle, FileSearch, Loader2, Mail } from 'lucide-react';

type View = 'landing' | 'analyzer' | 'results';

function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [documentText, setDocumentText] = useState(''); // Renamed from 'document'
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState<HistoryItem[]>([]);
  const [showTour, setShowTour] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [emailSending, setEmailSending] = useState(false);

  useEffect(() => {
    // Load dark mode preference
    const darkModePref = localStorage.getItem('darkMode');
    if (darkModePref === 'true') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    // Load analysis history
    setAnalysisHistory(getHistory());

    // Show tour on first visit
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour && currentView === 'analyzer' && !analysis) {
      setTimeout(() => setShowTour(true), 1000);
    }
  }, [currentView, analysis]);

  const showSuccessToast = (message: string) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    document.documentElement.classList.toggle('dark');
    showSuccessToast(newDarkMode ? '🌙 Dark mode enabled' : '☀️ Light mode enabled');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    setError('');
    setLoading(true);

    try {
      if (file.type === 'application/pdf') {
        const arrayBuffer = await file.arrayBuffer();
        const base64String = btoa(
          new Uint8Array(arrayBuffer).reduce((data, byte) => data + String.fromCharCode(byte), '')
        );

        const extractedText = await GeminiService.extractPdfText(base64String);
        
        if (extractedText.trim()) {
          setDocumentText(extractedText);
          showSuccessToast('✓ PDF extracted successfully!');
        } else {
          setError('No text found in PDF. The PDF might be scanned or image-based.');
        }
      } else if (file.type === 'text/plain') {
        const text = await file.text();
        setDocumentText(text);
        showSuccessToast('✓ File loaded successfully!');
      } else {
        setError('Please upload a PDF or TXT file');
      }
    } catch (err: any) {
      console.error('File upload error:', err);
      if (err.message.includes('API key')) {
        setError('Invalid API key. Please check your Gemini API key in src/services/geminiService.ts');
      } else {
        setError(`Failed to process file: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const analyzeDocument = async () => {
    if (!documentText.trim()) {
      setError('Please enter or upload a document to analyze');
      return;
    }

    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const result = await GeminiService.analyzeDocument(documentText);
      setAnalysis(result);
      setCurrentView('results');
      setActiveTab('overview');
      
      // Initialize chat
      setChatMessages([
        {
          role: 'assistant',
          content: `I've analyzed your document. It's a **${result.documentType}** with a threat score of **${result.threatScore}/100**. ${result.quickVerdict.topConcern}\n\nAsk me anything about the risks, clauses, or implications!`,
        },
      ]);

      // Save to history
      saveToHistory(result, documentText);
      setAnalysisHistory(getHistory());

      showSuccessToast('✓ Analysis complete!');
    } catch (err: any) {
      console.error('Analysis error:', err);
      if (err.message.includes('API key')) {
        setError('Invalid API key. Get your free key from https://aistudio.google.com/app/apikey and add it to src/services/geminiService.ts');
      } else if (err.message.includes('JSON')) {
        setError('Error parsing analysis. Please try again with a different document.');
      } else {
        setError(`Error analyzing document: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChatSubmit = async () => {
    if (!chatInput.trim() || !analysis) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setChatLoading(true);

    try {
      const response = await GeminiService.chatWithDocument(userMessage, analysis, documentText);
      setChatMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      console.error('Chat error:', err);
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try asking again.',
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleExport = () => {
    if (!analysis) return;
    exportToText(analysis);
    showSuccessToast('✓ Report downloaded!');
  };

  const handleShare = () => {
    if (!analysis) return;
    const link = generateShareLink(analysis);
    setShareLink(link);
    setShowShareModal(true);
  };

  const handleCopyShareLink = async () => {
    const success = await copyToClipboard(shareLink);
    if (success) {
      showSuccessToast('✓ Link copied to clipboard!');
    }
  };

  const handleEmail = () => {
    setShowEmailModal(true);
  };

  const sendEmail = async () => {
    if (!emailAddress || !analysis) return;

    setEmailSending(true);
    
    // Simulate email sending (in production, you'd call your backend API)
    setTimeout(() => {
      setEmailSending(false);
      setShowEmailModal(false);
      showSuccessToast('✓ Report sent to ' + emailAddress);
      setEmailAddress('');
    }, 2000);
  };

  const loadFromHistory = (item: HistoryItem) => {
    setAnalysis(item.fullAnalysis);
    setDocumentText(item.documentText);
    setCurrentView('results');
    setShowHistory(false);
    showSuccessToast('✓ Analysis loaded from history');
  };

  const handleClearHistory = () => {
    clearHistory();
    setAnalysisHistory([]);
    showSuccessToast('✓ History cleared');
  };

  const closeTour = () => {
    setShowTour(false);
    localStorage.setItem('hasSeenTour', 'true');
  };

  const nextTourStep = () => {
    if (tourStep < tourSteps.length - 1) {
      setTourStep(tourStep + 1);
    } else {
      closeTour();
    }
  };

  const prevTourStep = () => {
    if (tourStep > 0) {
      setTourStep(tourStep - 1);
    }
  };

  const tourSteps = [
    {
      title: 'Upload Your Document',
      description: 'Drag & drop a PDF or paste text from any legal document. We support contracts, agreements, terms of service, and more.',
    },
    {
      title: 'Start Analysis',
      description: 'Click here to analyze your document. Our AI will scan for hidden clauses, risks, and unfavorable terms in seconds.',
    },
    {
      title: 'AI Chat Assistant',
      description: 'Ask questions about your document! Get instant explanations of clauses, risks, and legal terms in plain English.',
    },
    {
      title: 'Export & Share',
      description: 'Download your analysis as a report or share it with colleagues via a secure link.',
    },
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div className="bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
            <div className="animate-bounce">
              <CheckCircle className="w-6 h-6" />
            </div>
            <span className="font-semibold">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Share Analysis</h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">Share this analysis with your team or save it for later</p>
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl mb-4 flex items-center gap-3">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="flex-1 bg-transparent text-sm text-slate-700 dark:text-slate-300 outline-none"
              />
              <button
                onClick={handleCopyShareLink}
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
            <button
              onClick={() => setShowShareModal(false)}
              className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white py-3 rounded-xl font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Email Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Email Report</h3>
              <button
                onClick={() => setShowEmailModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">Send this analysis report to your email</p>
            <input
              type="email"
              value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border border-slate-200 dark:border-slate-600 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 focus:outline-none mb-4 bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowEmailModal(false)}
                className="flex-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white py-3 rounded-xl font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={sendEmail}
                disabled={emailSending || !emailAddress}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-600 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
              >
                {emailSending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    Send Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* History Modal */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-3xl w-full max-h-[80vh] overflow-y-auto animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Analysis History</h3>
              <div className="flex gap-2">
                <button
                  onClick={handleClearHistory}
                  className="text-red-500 hover:text-red-600 text-sm font-medium"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowHistory(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            {analysisHistory.length === 0 ? (
              <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                <FileSearch className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No analysis history yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {analysisHistory.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => loadFromHistory(item)}
                    className="p-4 border border-slate-200 dark:border-slate-600 rounded-xl hover:border-blue-500 dark:hover:border-blue-400 cursor-pointer transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 dark:text-white">{item.documentType}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {new Date(item.timestamp).toLocaleDateString()} at{' '}
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          item.threatLevel === 'critical'
                            ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                            : item.threatLevel === 'high'
                            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300'
                            : item.threatLevel === 'medium'
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                            : 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                        }`}
                      >
                        {item.threatScore}/100
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Onboarding Tour */}
      {showTour && (
        <div className="fixed inset-0 bg-black/70 z-50 animate-fade-in">
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-md w-full mx-4 animate-slide-in shadow-2xl">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                  <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{tourSteps[tourStep].title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Step {tourStep + 1} of {tourSteps.length}
                  </p>
                </div>
              </div>
              <button onClick={closeTour} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-slate-700 dark:text-slate-300 mb-6">{tourSteps[tourStep].description}</p>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {tourSteps.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 rounded-full transition-all ${
                      idx === tourStep ? 'w-8 bg-blue-600 dark:bg-blue-500' : 'w-2 bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                {tourStep > 0 && (
                  <button
                    onClick={prevTourStep}
                    className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={nextTourStep}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  {tourStep === tourSteps.length - 1 ? 'Get Started' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      {currentView === 'landing' && (
        <LandingPage
          onGetStarted={() => setCurrentView('analyzer')}
          onToggleDarkMode={toggleDarkMode}
          darkMode={darkMode}
        />
      )}

      {currentView === 'analyzer' && (
        <AnalyzerPage
          document={documentText}
          onDocumentChange={setDocumentText}
          uploadedFileName={uploadedFileName}
          onFileUpload={handleFileUpload}
          onAnalyze={analyzeDocument}
          loading={loading}
          error={error}
          onBack={() => setCurrentView('landing')}
          onToggleDarkMode={toggleDarkMode}
          onShowHistory={() => setShowHistory(true)}
          onShowTour={() => setShowTour(true)}
          darkMode={darkMode}
          historyCount={analysisHistory.length}
        />
      )}

      {currentView === 'results' && analysis && (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
          <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                    <FileSearch className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xl font-semibold text-slate-900 dark:text-white">DocGuard AI</span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={toggleDarkMode}
                    className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    {darkMode ? '☀️' : '🌙'}
                  </button>
                  <button
                    onClick={() => {
                      setCurrentView('analyzer');
                      setAnalysis(null);
                      setDocumentText('');
                      setUploadedFileName('');
                      setChatMessages([]);
                    }}
                    className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-medium"
                  >
                    New Analysis
                  </button>
                  <button
                    onClick={() => setCurrentView('landing')}
                    className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-medium"
                  >
                    ← Home
                  </button>
                </div>
              </div>
            </div>
          </header>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ResultsDisplay
                  analysis={analysis}
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  onExport={handleExport}
                  onShare={handleShare}
                  onEmail={handleEmail}
                  darkMode={darkMode}
                />
              </div>
              <div className="lg:col-span-1">
                <ChatBot
                  messages={chatMessages}
                  input={chatInput}
                  onInputChange={setChatInput}
                  onSubmit={handleChatSubmit}
                  loading={chatLoading}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;