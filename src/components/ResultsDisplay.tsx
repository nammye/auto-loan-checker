import { AlertTriangle, CheckCircle, AlertCircle, ArrowLeft, Mail, Share2, ExternalLink, HelpCircle } from 'lucide-react';
import { DealAnalysis, DealInput } from '../types';
import { useState } from 'react';

interface ResultsDisplayProps {
  analysis: DealAnalysis;
  dealInput: DealInput;
  onBack: () => void;
}

export function ResultsDisplay({ analysis, dealInput, onBack }: ResultsDisplayProps) {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const getSeverityClasses = (severity: 'fair' | 'high' | 'predatory') => {
    switch (severity) {
      case 'fair':
        return {
          bg: 'bg-emerald-50',
          border: 'border-emerald-500',
          text: 'text-emerald-600',
          textDark: 'text-emerald-700',
          bgLight: 'bg-emerald-100'
        };
      case 'high':
        return {
          bg: 'bg-amber-50',
          border: 'border-amber-500',
          text: 'text-amber-600',
          textDark: 'text-amber-700',
          bgLight: 'bg-amber-100'
        };
      case 'predatory':
        return {
          bg: 'bg-red-50',
          border: 'border-red-500',
          text: 'text-red-600',
          textDark: 'text-red-700',
          bgLight: 'bg-red-100'
        };
    }
  };

  const getSeverityIcon = (severity: 'fair' | 'high' | 'predatory') => {
    switch (severity) {
      case 'fair':
        return <CheckCircle className="w-6 h-6" />;
      case 'high':
        return <AlertCircle className="w-6 h-6" />;
      case 'predatory':
        return <AlertTriangle className="w-6 h-6" />;
    }
  };

  const getSeverityLabel = (severity: 'fair' | 'high' | 'predatory') => {
    switch (severity) {
      case 'fair':
        return 'Fair Deal';
      case 'high':
        return 'Slightly High';
      case 'predatory':
        return 'Predatory';
    }
  };

  const severityClasses = getSeverityClasses(analysis.severity);
  const fairItemsCount = analysis.addOnAnalyses.filter(a => a.severity === 'fair').length;
  const highItemsCount = analysis.addOnAnalyses.filter(a => a.severity === 'high').length;
  const predatoryItemsCount = analysis.addOnAnalyses.filter(a => a.severity === 'predatory').length;
  const meterPosition = Math.min(analysis.overallMarkupPercent, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Start Over
        </button>

        <div className={`${severityClasses.bg} border-2 ${severityClasses.border} rounded-2xl p-6 sm:p-8 mb-6 shadow-lg`}>
          <div className="flex items-center gap-4 mb-4">
            <div className={severityClasses.text}>
              {getSeverityIcon(analysis.severity)}
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Overall Grade: {analysis.overallGrade}
              </h2>
              <p className={`text-lg ${severityClasses.textDark} font-medium`}>
                {getSeverityLabel(analysis.severity)}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-700">Dealer Profit Meter</span>
              <span className={`text-lg font-bold ${severityClasses.text}`}>
                {analysis.overallMarkupPercent.toFixed(1)}%
              </span>
            </div>
            <div className="relative h-8 bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 rounded-full overflow-hidden">
              <div className="absolute inset-0 flex">
                <div className="flex-1 border-r-2 border-white/50" />
                <div className="flex-1 border-r-2 border-white/50" />
                <div className="flex-1" />
              </div>
              <div
                className="absolute top-1/2 -translate-y-1/2 w-1 h-10 bg-slate-900 shadow-lg"
                style={{ left: `${meterPosition}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-600 mt-1">
              <span>0% (Fair)</span>
              <span>40% (High)</span>
              <span>100%+ (Predatory)</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-center">
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-slate-600 mb-1">Total Dealer Profit</p>
              <p className="text-3xl font-bold text-slate-900">
                ${analysis.totalDealerProfit.toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-sm text-slate-600 mb-1">You Overpaid</p>
              <p className={`text-3xl font-bold ${severityClasses.text}`}>
                ${analysis.totalOverpayment.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {analysis.needsLegalWarning && (
          <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-6 mb-6 shadow-lg">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold text-red-900 mb-2">
                  Legal Warning
                </h3>
                <p className="text-red-800 leading-relaxed mb-3">
                  This deal shows signs of predatory lending practices. You may want to consult
                  with an attorney specializing in consumer protection.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
                >
                  Find Consumer Protection Attorney
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6 shadow-lg">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            What You Should Have Paid
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-xl p-6">
              <p className="text-sm text-slate-600 mb-1">What You Paid</p>
              <p className="text-4xl font-bold text-slate-900">
                ${(dealInput.vehicle.purchasePrice + (dealInput.docFee || 0)).toLocaleString()}
              </p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-6">
              <p className="text-sm text-emerald-700 mb-1">What's Fair</p>
              <p className="text-4xl font-bold text-emerald-600">
                ${analysis.fairTotalCost.toLocaleString()}
              </p>
            </div>
          </div>
          {analysis.totalOverpayment > 0 && (
            <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-center text-lg">
                <span className="font-semibold text-amber-900">
                  You overpaid by ${analysis.totalOverpayment.toLocaleString()}
                </span>
              </p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-6 shadow-lg">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            Detailed Breakdown
          </h3>

          {analysis.addOnAnalyses.length === 0 && (
            <p className="text-slate-600 italic">No add-ons were analyzed.</p>
          )}

          <div className="space-y-4">
            {analysis.addOnAnalyses.map((item, index) => {
              const itemClasses = getSeverityClasses(item.severity);
              return (
                <div
                  key={index}
                  className={`border-2 ${itemClasses.border} ${itemClasses.bg} rounded-xl p-4 sm:p-6`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-bold text-slate-900">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => setActiveTooltip(activeTooltip === item.name ? null : item.name)}
                          className="text-slate-400 hover:text-blue-500 transition-colors"
                        >
                          <HelpCircle className="w-4 h-4" />
                        </button>
                      </div>
                      {activeTooltip === item.name && (
                        <div className="bg-slate-800 text-white text-sm rounded-lg p-3 mb-2 shadow-xl">
                          <p className="font-medium mb-1">What is this?</p>
                          <p className="mb-2">{item.description}</p>
                          <p className="font-medium mb-1">Consumer Tip:</p>
                          <p>{item.consumerTip}</p>
                        </div>
                      )}
                      <p className="text-sm text-slate-600">{item.description}</p>
                    </div>
                    <div className={`${itemClasses.text} ml-4`}>
                      {getSeverityIcon(item.severity)}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-slate-600 mb-1">You Paid</p>
                      <p className="text-xl font-bold text-slate-900">
                        ${item.paidAmount.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Typical Cost</p>
                      <p className="text-xl font-bold text-emerald-600">
                        ${item.typicalCost.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Overpayment</p>
                      <p className={`text-xl font-bold ${itemClasses.text}`}>
                        ${item.overpayment.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <span className="text-sm font-medium text-slate-700">Markup</span>
                    <span className={`text-lg font-bold ${itemClasses.text}`}>
                      {item.markupPercent.toFixed(0)}% {getSeverityLabel(item.severity)}
                    </span>
                  </div>

                  {item.severity === 'fair' && (
                    <p className="mt-3 text-sm text-emerald-700 bg-emerald-100 p-2 rounded">
                      This is reasonable profit. Dealers need to make money to stay in business.
                    </p>
                  )}
                  {item.severity === 'high' && (
                    <p className="mt-3 text-sm text-amber-700 bg-amber-100 p-2 rounded">
                      You paid a bit more than necessary. Could have negotiated better, but not terrible.
                    </p>
                  )}
                  {item.severity === 'predatory' && (
                    <p className="mt-3 text-sm text-red-700 bg-red-100 p-2 rounded">
                      This is excessive markup. You significantly overpaid. This add-on is often used to exploit uninformed buyers.
                    </p>
                  )}

                  <details className="mt-3">
                    <summary className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer font-medium">
                      Show consumer tip
                    </summary>
                    <p className="mt-2 text-sm text-slate-700 bg-blue-50 p-3 rounded">
                      {item.consumerTip}
                    </p>
                  </details>
                </div>
              );
            })}
          </div>

          {analysis.interestRateAnalysis && (
            <div className={`mt-4 border-2 ${analysis.interestRateAnalysis.isExcessive ? 'border-red-200 bg-red-50' : 'border-emerald-200 bg-emerald-50'} rounded-xl p-4 sm:p-6`}>
              <h4 className="text-lg font-bold text-slate-900 mb-3">Interest Rate Analysis</h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">Your Rate</p>
                  <p className="text-xl font-bold text-slate-900">
                    {analysis.interestRateAnalysis.userRate.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Typical Range</p>
                  <p className="text-xl font-bold text-emerald-600">
                    {analysis.interestRateAnalysis.typicalRangeLow.toFixed(2)}% - {analysis.interestRateAnalysis.typicalRangeHigh.toFixed(2)}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Status</p>
                  <p className={`text-xl font-bold ${analysis.interestRateAnalysis.isExcessive ? 'text-red-600' : 'text-emerald-600'}`}>
                    {analysis.interestRateAnalysis.isExcessive ? 'High' : 'Fair'}
                  </p>
                </div>
              </div>
              {analysis.interestRateAnalysis.isExcessive && (
                <p className="mt-3 text-sm text-red-700 bg-red-100 p-2 rounded">
                  Your interest rate is higher than typical for your credit tier. Consider refinancing with a credit union.
                </p>
              )}
            </div>
          )}

          {analysis.docFeeAnalysis && (
            <div className={`mt-4 border-2 ${analysis.docFeeAnalysis.isExcessive ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-emerald-50'} rounded-xl p-4 sm:p-6`}>
              <h4 className="text-lg font-bold text-slate-900 mb-3">Documentation Fee</h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-slate-600 mb-1">You Paid</p>
                  <p className="text-xl font-bold text-slate-900">
                    ${analysis.docFeeAnalysis.paidAmount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">State Limit</p>
                  <p className="text-xl font-bold text-slate-900">
                    {analysis.docFeeAnalysis.stateLimit ? `$${analysis.docFeeAnalysis.stateLimit.toLocaleString()}` : 'No Limit'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">Status</p>
                  <p className={`text-xl font-bold ${analysis.docFeeAnalysis.isExcessive ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {analysis.docFeeAnalysis.isExcessive ? 'High' : 'Fair'}
                  </p>
                </div>
              </div>
              {analysis.docFeeAnalysis.isExcessive && analysis.docFeeAnalysis.stateLimit && (
                <p className="mt-3 text-sm text-amber-700 bg-amber-100 p-2 rounded">
                  Your doc fee exceeds the state legal limit of ${analysis.docFeeAnalysis.stateLimit}. This may be illegal in your state.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 sm:p-8 mb-6 shadow-lg">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Deal Summary</h3>
          <div className="grid sm:grid-cols-3 gap-4 mb-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span className="font-bold text-2xl text-emerald-600">{fairItemsCount}</span>
              </div>
              <p className="text-sm text-slate-600">Fair Items</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                <span className="font-bold text-2xl text-amber-600">{highItemsCount}</span>
              </div>
              <p className="text-sm text-slate-600">Overpriced Items</p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span className="font-bold text-2xl text-red-600">{predatoryItemsCount}</span>
              </div>
              <p className="text-sm text-slate-600">Predatory Items</p>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-lg font-semibold text-slate-900 mb-2">
              Total Savings if Negotiated: <span className="text-blue-600">${analysis.totalOverpayment.toLocaleString()}</span>
            </p>
            <p className="text-sm text-slate-600">
              Next time, check deals BEFORE signing
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <button className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-colors shadow-lg">
            <Mail className="w-5 h-5" />
            Email Me These Results
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-colors shadow-lg">
            <Share2 className="w-5 h-5" />
            Share My Results
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg">
          <h3 className="text-xl font-bold text-slate-900 mb-3">
            Want Better Deals Next Time?
          </h3>
          <p className="text-slate-600 mb-4">
            Find pre-negotiated deals and avoid dealer markups
          </p>
          <a
            href="https://demohunter.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors"
          >
            Visit DemoHunter.io
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-8 bg-slate-800 rounded-2xl p-6 text-center">
          <h3 className="text-xl font-bold text-white mb-2">
            This Tool is Free and Open Source
          </h3>
          <p className="text-slate-300 mb-4">
            If it helped you, consider donating to keep it running
          </p>
          <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-colors">
            Support This Project
          </button>
        </div>
      </div>
    </div>
  );
}
