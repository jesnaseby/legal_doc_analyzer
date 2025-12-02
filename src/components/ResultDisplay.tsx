import React from 'react';
import {
  Shield,
  Activity,
  Download,
  Share2,
  Mail,
  Target,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Users,
  DollarSign,
  Scale,
  Calendar,
} from 'lucide-react';
import { Analysis } from '../types';
import { getVerdictColor, getVerdictText, getSeverityColor } from '../Utils/helpers';

interface ResultsDisplayProps {
  analysis: Analysis;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onExport: () => void;
  onShare: () => void;
  onEmail: () => void;
  darkMode: boolean;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({
  analysis,
  activeTab,
  onTabChange,
  onExport,
  onShare,
  onEmail,
  darkMode,
}) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: Eye },
    { id: 'hidden', label: 'Hidden Clauses', icon: AlertTriangle },
    { id: 'risks', label: 'Key Risks', icon: Shield },
    { id: 'parties', label: 'Parties', icon: Users },
  ];

  return (
    <div className="space-y-6">
      {/* Verdict Banner */}
      <div
        className={`bg-gradient-to-r ${getVerdictColor(
          analysis.quickVerdict.shouldSign
        )} rounded-2xl p-8 text-white shadow-lg animate-scale-in`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-10 h-10 animate-bounce" />
              <h2 className="text-3xl font-bold">{getVerdictText(analysis.quickVerdict.shouldSign)}</h2>
            </div>
            <p className="text-lg opacity-95 mb-4">{analysis.quickVerdict.topConcern}</p>
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-lg">
              <Activity className="w-5 h-5" />
              <span className="font-medium">{analysis.quickVerdict.actionRequired}</span>
            </div>
          </div>
          <div className="text-right ml-6">
            <div className="text-5xl font-bold mb-1">{analysis.threatScore}</div>
            <div className="text-sm opacity-90">Risk Score</div>
          </div>
        </div>
      </div>

      {/* Export Actions */}
      <div
        id="export-section"
        className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 animate-slide-in"
      >
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onExport}
            className="flex-1 min-w-[180px] bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
          >
            <Download className="w-5 h-5" />
            Export Report
          </button>
          <button
            onClick={onEmail}
            className="flex-1 min-w-[180px] bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
          >
            <Mail className="w-5 h-5" />
            Email Report
          </button>
          <button
            onClick={onShare}
            className="flex-1 min-w-[180px] bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
          >
            <Share2 className="w-5 h-5" />
            Share
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden animate-slide-in">
        <div className="border-b border-slate-200 dark:border-slate-700 overflow-x-auto">
          <div className="flex min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700/50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Summary</h3>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.summary}</p>
              </div>

              {/* Risk Scores */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Legal', score: analysis.threatScores.legal, icon: Scale, color: 'red' },
                  { label: 'Financial', score: analysis.threatScores.financial, icon: DollarSign, color: 'orange' },
                  { label: 'Operational', score: analysis.threatScores.operational, icon: Target, color: 'blue' },
                  { label: 'Reputational', score: analysis.threatScores.reputational, icon: TrendingUp, color: 'purple' },
                ].map((item, idx) => (
                  <div
                    key={item.label}
                    className={`bg-${item.color}-50 dark:bg-${item.color}-900/30 p-5 rounded-xl border border-${item.color}-200 dark:border-${item.color}-800 animate-fade-in`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <item.icon className={`w-6 h-6 text-${item.color}-600 dark:text-${item.color}-400`} />
                      <span className={`text-3xl font-bold text-${item.color}-600 dark:text-${item.color}-400`}>
                        {item.score}
                      </span>
                    </div>
                    <div className={`text-sm font-medium text-${item.color}-900 dark:text-${item.color}-300 mb-2`}>
                      {item.label} Risk
                    </div>
                    <div className={`w-full bg-${item.color}-200 dark:bg-${item.color}-800 rounded-full h-2 overflow-hidden`}>
                      <div
                        className={`bg-${item.color}-600 dark:bg-${item.color}-500 h-2 rounded-full transition-all duration-1000`}
                        style={{ width: `${item.score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Red Flags */}
              {analysis.redFlags && analysis.redFlags.length > 0 && (
                <div className="animate-slide-in">
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
                    Immediate Red Flags
                  </h4>
                  <div className="space-y-3">
                    {analysis.redFlags.map((flag, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-xl border-l-4 animate-fade-in ${
                          flag.severity === 'critical'
                            ? 'bg-red-50 dark:bg-red-900/30 border-red-600 dark:border-red-500'
                            : flag.severity === 'high'
                            ? 'bg-orange-50 dark:bg-orange-900/30 border-orange-600 dark:border-orange-500'
                            : 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-600 dark:border-yellow-500'
                        }`}
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h5 className="font-bold text-slate-900 dark:text-white mb-1">{flag.flag}</h5>
                            <p className="text-sm text-slate-700 dark:text-slate-300">{flag.explanation}</p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getSeverityColor(
                              flag.severity
                            )}`}
                          >
                            {flag.severity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Financial Impact */}
              {analysis.financialImpact && (
                <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
                  <h4 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2">
                    <DollarSign className="w-6 h-6" />
                    Financial Impact
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">Estimated Cost</p>
                      <p className="text-lg font-bold text-blue-900 dark:text-blue-200">
                        {analysis.financialImpact.estimatedCost}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">Potential Liability</p>
                      <p className="text-lg font-bold text-blue-900 dark:text-blue-200">
                        {analysis.financialImpact.potentialLiability}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-1">Payment Terms</p>
                      <p className="text-blue-900 dark:text-blue-200">{analysis.financialImpact.paymentTerms}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Deadlines */}
              {analysis.deadlines && analysis.deadlines.length > 0 && (
                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    Critical Deadlines
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {analysis.deadlines.map((deadline, idx) => (
                      <div
                        key={idx}
                        className={`p-5 rounded-xl border-l-4 ${
                          deadline.isOverdue
                            ? 'bg-red-50 dark:bg-red-900/30 border-red-600 dark:border-red-500'
                            : deadline.urgencyLevel === 'immediate'
                            ? 'bg-red-50 dark:bg-red-900/30 border-red-500 dark:border-red-400'
                            : deadline.urgencyLevel === 'urgent'
                            ? 'bg-orange-50 dark:bg-orange-900/30 border-orange-500 dark:border-orange-400'
                            : 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-500 dark:border-yellow-400'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-bold text-slate-900 dark:text-white text-lg">{deadline.deadline}</h5>
                          <div className="flex gap-2">
                            {deadline.isOverdue && (
                              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-red-600 text-white">
                                OVERDUE
                              </span>
                            )}
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                deadline.urgencyLevel === 'immediate'
                                  ? 'bg-red-200 dark:bg-red-800 text-red-800 dark:text-red-200'
                                  : deadline.urgencyLevel === 'urgent'
                                  ? 'bg-orange-200 dark:bg-orange-800 text-orange-800 dark:text-orange-200'
                                  : 'bg-yellow-200 dark:bg-yellow-800 text-yellow-800 dark:text-yellow-200'
                              }`}
                            >
                              {deadline.urgencyLevel}
                            </span>
                          </div>
                        </div>
                        {deadline.daysRemaining !== undefined && (
                          <p className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                            {deadline.isOverdue ? 'PAST DUE' : `${deadline.daysRemaining} days remaining`}
                          </p>
                        )}
                        {deadline.consequence && (
                          <div className="bg-white dark:bg-slate-800 p-3 rounded-lg mt-3">
                            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">
                              If Missed:
                            </p>
                            <p className="text-sm text-slate-900 dark:text-white font-medium">{deadline.consequence}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Hidden Clauses Tab */}
          {activeTab === 'hidden' && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Hidden & Concerning Clauses</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Terms that could be easily missed or misunderstood
              </p>
              {analysis.hiddenClauses && analysis.hiddenClauses.length > 0 ? (
                analysis.hiddenClauses.map((clause, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden hover:border-blue-300 dark:hover:border-blue-600 transition-all animate-slide-in"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div
                      className={`p-4 ${
                        clause.severity === 'critical'
                          ? 'bg-red-50 dark:bg-red-900/30'
                          : clause.severity === 'high'
                          ? 'bg-orange-50 dark:bg-orange-900/30'
                          : clause.severity === 'medium'
                          ? 'bg-yellow-50 dark:bg-yellow-900/30'
                          : 'bg-blue-50 dark:bg-blue-900/30'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-lg font-bold text-slate-900 dark:text-white">{clause.title}</h4>
                            <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-1 rounded font-medium">
                              {clause.location}
                            </span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getSeverityColor(clause.severity)}`}>
                          {clause.severity}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-800 space-y-4">
                      <div>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">
                          Original Legal Text
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 italic bg-slate-50 dark:bg-slate-900 p-3 rounded border-l-2 border-slate-300 dark:border-slate-600">
                          "{clause.clause}"
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase mb-2">
                          🔍 Plain English Translation
                        </p>
                        <p className="text-base text-slate-900 dark:text-white font-medium">{clause.plainEnglish}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase mb-2">
                          ⚠️ Impact on You
                        </p>
                        <p className="text-base text-slate-800 dark:text-slate-200">{clause.impact}</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
                        <p className="text-xs font-bold text-green-700 dark:text-green-400 uppercase mb-2">
                          ✓ Recommended Action
                        </p>
                        <p className="text-base text-green-900 dark:text-green-200 font-medium">{clause.recommendation}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-500 dark:text-slate-400">
                  <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No hidden clauses detected</p>
                </div>
              )}
            </div>
          )}

          {/* Key Risks Tab */}
          {activeTab === 'risks' && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Risk Analysis</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Comprehensive breakdown of all identified risks
              </p>
              {analysis.keyRisks.map((risk, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-xl border-l-4 animate-slide-in ${
                    risk.severity === 'critical'
                      ? 'bg-red-50 dark:bg-red-900/30 border-red-600 dark:border-red-500'
                      : risk.severity === 'high'
                      ? 'bg-orange-50 dark:bg-orange-900/30 border-orange-600 dark:border-orange-500'
                      : risk.severity === 'medium'
                      ? 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-600 dark:border-yellow-500'
                      : 'bg-green-50 dark:bg-green-900/30 border-green-600 dark:border-green-500'
                  }`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white flex-1">{risk.risk}</h4>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                        {risk.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getSeverityColor(risk.severity)}`}>
                        {risk.severity}
                      </span>
                    </div>
                  </div>
                  {risk.likelihood && (
                    <div className="mb-2">
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Likelihood: </span>
                      <span
                        className={`text-sm font-bold ${
                          risk.likelihood === 'high'
                            ? 'text-red-700 dark:text-red-400'
                            : risk.likelihood === 'medium'
                            ? 'text-orange-700 dark:text-orange-400'
                            : 'text-green-700 dark:text-green-400'
                        }`}
                      >
                        {risk.likelihood}
                      </span>
                    </div>
                  )}
                  <p className="text-slate-800 dark:text-slate-200">{risk.impact}</p>
                </div>
              ))}
            </div>
          )}

          {/* Parties Tab */}
          {activeTab === 'parties' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Party Analysis</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Understanding each party's position and leverage
                </p>
              </div>

              {/* Identified Parties */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 dark:bg-indigo-900/30 p-5 rounded-xl border border-indigo-200 dark:border-indigo-800">
                  <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400 mb-2">Sender</p>
                  <p className="text-xl font-bold text-indigo-900 dark:text-indigo-200">{analysis.entities.sender}</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/30 p-5 rounded-xl border border-purple-200 dark:border-purple-800">
                  <p className="text-sm font-medium text-purple-700 dark:text-purple-400 mb-2">Recipient</p>
                  <p className="text-xl font-bold text-purple-900 dark:text-purple-200">{analysis.entities.recipient}</p>
                </div>
              </div>

              {/* Detailed Party Perspectives */}
              {analysis.parties.map((party, idx) => (
                <div
                  key={idx}
                  className="border-2 border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden hover:border-purple-300 dark:hover:border-purple-600 transition-colors"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-5 border-b border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">{party.name}</h4>
                        <p className="text-slate-600 dark:text-slate-400">{party.role}</p>
                      </div>
                      {party.powerPosition && (
                        <span
                          className={`px-4 py-2 rounded-lg font-bold text-sm ${
                            party.powerPosition === 'strong'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                              : party.powerPosition === 'balanced'
                              ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                              : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                          }`}
                        >
                          {party.powerPosition.toUpperCase()} Position
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6 bg-white dark:bg-slate-800 grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-bold text-red-900 dark:text-red-300 mb-3 flex items-center gap-2">
                        <XCircle className="w-5 h-5" />
                        Risks
                      </h5>
                      <ul className="space-y-2">
                        {party.perspective.risks.map((risk, i) => (
                          <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                            <span className="text-red-500 dark:text-red-400 mt-1">●</span>
                            <span>{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-bold text-green-900 dark:text-green-300 mb-3 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Benefits
                      </h5>
                      <ul className="space-y-2">
                        {party.perspective.benefits.map((benefit, i) => (
                          <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                            <span className="text-green-500 dark:text-green-400 mt-1">●</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {party.perspective.mustNegotiate && party.perspective.mustNegotiate.length > 0 && (
                      <div className="md:col-span-2 bg-orange-50 dark:bg-orange-900/30 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                        <h5 className="font-bold text-orange-900 dark:text-orange-300 mb-2 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" />
                          Must Negotiate
                        </h5>
                        <ul className="space-y-1">
                          {party.perspective.mustNegotiate.map((item, i) => (
                            <li key={i} className="text-sm text-orange-900 dark:text-orange-200">
                              • {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Recommendations */}
              {analysis.recommendations && (
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl shadow-sm border-2 border-indigo-200 dark:border-indigo-800 p-8">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    Expert Recommendations
                  </h3>

                  {analysis.recommendations.immediate && analysis.recommendations.immediate.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-lg font-bold text-red-900 dark:text-red-300 mb-3">Immediate Actions</h4>
                      <div className="space-y-2">
                        {analysis.recommendations.immediate.map((action, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-lg border border-red-200 dark:border-red-800"
                          >
                            <div className="bg-red-600 text-white w-7 h-7 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm">
                              {idx + 1}
                            </div>
                            <p className="text-slate-900 dark:text-white font-medium flex-1">{action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {analysis.recommendations.beforeSigning && analysis.recommendations.beforeSigning.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-lg font-bold text-yellow-900 dark:text-yellow-300 mb-3">Before You Sign</h4>
                      <div className="space-y-2">
                        {analysis.recommendations.beforeSigning.map((action, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800"
                          >
                            <CheckCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                            <p className="text-slate-900 dark:text-white font-medium flex-1">{action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {analysis.recommendations.negotiate && analysis.recommendations.negotiate.length > 0 && (
                    <div>
                      <h4 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-3">Points to Negotiate</h4>
                      <div className="space-y-2">
                        {analysis.recommendations.negotiate.map((action, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 bg-white dark:bg-slate-800 p-4 rounded-lg border border-blue-200 dark:border-blue-800"
                          >
                            <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                            <p className="text-slate-900 dark:text-white font-medium flex-1">{action}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};