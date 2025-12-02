import React from 'react';
import { 
  FileText, Shield, BarChart3, MessageSquare, Bot, ArrowRight, 
  Check, Users, Globe, Lock, Award, TrendingUp, Clock,
  Building2, Scale, Eye, Brain, Zap, Target, Star,
  Play, Search, BookOpen, ShieldCheck
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onToggleDarkMode: () => void;
  darkMode: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onToggleDarkMode, darkMode }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Professional Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">DocAnalyze</span>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">AI Document Intelligence</div>
              </div>
            </div>
            
            <nav className="hidden lg:flex items-center gap-8">
              <a href="#features" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 font-medium transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 font-medium transition-colors">
                How It Works
              </a>
              <a href="#use-cases" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 font-medium transition-colors">
                Use Cases
              </a>
              <a href="#pricing" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 font-medium transition-colors">
                Pricing
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={onToggleDarkMode}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white p-2 rounded-lg transition-colors"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button className="text-gray-700 dark:text-gray-300 hover:text-blue-600 font-medium transition-colors">
                Sign In
              </button>
              <button
                onClick={onGetStarted}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
              >
                Analyze Document
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Clear and Direct */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Understand Your Documents
              <span className="block text-blue-600">Before You Sign</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
              Upload any contract or agreement. Our AI instantly identifies risks, explains complex terms, 
              and helps you make informed decisions. Perfect for businesses, individuals, and legal professionals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <button
                onClick={onGetStarted}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center gap-3"
              >
                <FileText className="w-5 h-5" />
                Analyze Document Now
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center gap-3">
                <Play className="w-5 h-5" />
                See How It Works
              </button>
            </div>

            {/* User Types */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  icon: Building2,
                  title: 'Business Teams',
                  description: 'Review contracts, agreements, and vendor terms quickly'
                },
                {
                  icon: Users,
                  title: 'Legal Professionals',
                  description: 'Accelerate document review and risk assessment'
                },
                {
                  icon: User,
                  title: 'Individuals',
                  description: 'Understand rental agreements, service terms, and more'
                }
              ].map((user, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                  <user.icon className="w-8 h-8 text-blue-600 mb-3" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{user.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{user.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Simple Steps */}
      <section id="how-it-works" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Simple Three-Step Process
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Get comprehensive document analysis in minutes, not hours
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                icon: FileText,
                title: 'Upload Document',
                description: 'Upload your contract, agreement, or terms document. We support PDF, Word, and text files.'
              },
              {
                step: '2',
                icon: Brain,
                title: 'AI Analysis',
                description: 'Our AI scans for risks, hidden clauses, and complex terms. Get instant threat assessment.'
              },
              {
                step: '3',
                icon: ShieldCheck,
                title: 'Get Results',
                description: 'Receive clear analysis with risk scores, plain-English explanations, and recommendations.'
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <step.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features - Practical Benefits */}
      <section id="features" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Stay Protected
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Comprehensive analysis tools for all your document review needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Risk Detection',
                description: 'Identify hidden risks, unfair terms, and potential liabilities automatically.'
              },
              {
                icon: Search,
                title: 'Clause Analysis',
                description: 'Understand complex legal language with plain-English explanations.'
              },
              {
                icon: MessageSquare,
                title: 'AI Assistant',
                description: 'Ask questions about any part of your document and get instant answers.'
              },
              {
                icon: BarChart3,
                title: 'Threat Scoring',
                description: 'Get clear risk scores for legal, financial, and operational impacts.'
              },
              {
                icon: Clock,
                title: 'Time Saving',
                description: 'Reduce document review time from hours to minutes.'
              },
              {
                icon: Lock,
                title: 'Secure & Private',
                description: 'Enterprise-grade security with end-to-end encryption.'
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
              >
                <feature.icon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Assistant Section - Practical Demo */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-medium mb-6">
                <Bot className="w-4 h-4" />
                Ask Our AI Assistant
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Get Instant Answers About Your Document
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Confused by legal jargon? Our AI assistant can explain any clause, identify risks, 
                and provide practical advice in simple language.
              </p>
              
              <div className="space-y-4">
                {[
                  'What does this termination clause really mean?',
                  'Are there any hidden auto-renewal terms?',
                  'What are my risks in this agreement?',
                  'How does this compare to standard terms?'
                ].map((question, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <ArrowRight className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>"{question}"</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Simple Chat Demo */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-gray-300 dark:bg-gray-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium">You</span>
                  </div>
                  <div className="bg-white dark:bg-gray-700 rounded-lg px-4 py-3 border border-gray-200 dark:border-gray-600">
                    <p className="text-gray-900 dark:text-white text-sm">
                      What's risky about the liability clause on page 3?
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg px-4 py-3 border border-blue-200 dark:border-blue-800">
                    <p className="text-gray-900 dark:text-white text-sm mb-2">
                      The liability is capped very low. If something goes wrong, you might not be fully covered. 
                      Most businesses ask for higher limits.
                    </p>
                    <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                      Risk Level: Medium - Consider negotiating higher limits
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex items-center gap-3">
                    <input 
                      type="text" 
                      placeholder="Ask about your document..."
                      className="flex-1 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Perfect For These Situations
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Whether you're reviewing one document or hundreds
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Employment Contracts',
                description: 'Understand your rights and obligations'
              },
              {
                title: 'Vendor Agreements',
                description: 'Review terms with suppliers and partners'
              },
              {
                title: 'Rental Agreements',
                description: 'Spot hidden fees and unfair terms'
              },
              {
                title: 'Service Terms',
                description: 'Know what you\'re agreeing to online'
              },
              {
                title: 'Business Contracts',
                description: 'Protect your company interests'
              },
              {
                title: 'Loan Agreements',
                description: 'Understand financial commitments'
              },
              {
                title: 'NDA Review',
                description: 'Ensure fair confidentiality terms'
              },
              {
                title: 'Partnership Deals',
                description: 'Clarify roles and responsibilities'
              }
            ].map((useCase, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {useCase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Start Analyzing Your Documents Today
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of users who trust our AI to help them understand complex documents and make better decisions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              onClick={onGetStarted}
              className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl inline-flex items-center gap-3"
            >
              <FileText className="w-5 h-5" />
              Analyze Your First Document
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center gap-3">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>
          
          <div className="text-blue-200 text-sm">
            <p>No credit card required • Free document analysis • Secure and private</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-600 p-1 rounded">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">DocAnalyze</span>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered document analysis for everyone.
              </p>
            </div>
            
            {[
              {
                title: 'Product',
                links: ['Features', 'How It Works', 'Pricing', 'Security']
              },
              {
                title: 'Resources',
                links: ['Help Center', 'Documentation', 'Blog', 'Contact']
              },
              {
                title: 'Company',
                links: ['About', 'Privacy', 'Terms', 'Careers']
              }
            ].map((column, idx) => (
              <div key={idx}>
                <h4 className="font-semibold mb-4">{column.title}</h4>
                <ul className="space-y-2">
                  {column.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 DocAnalyze. Making complex documents understandable for everyone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Simple user icon component
const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);