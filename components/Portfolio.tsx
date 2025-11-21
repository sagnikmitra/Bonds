
import React, { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import { InvestorReport, InvestmentSummary } from '../types';
import { PieChart, Download, Calendar, Briefcase, TrendingUp } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [report, setReport] = useState<InvestorReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'HOLDINGS' | 'REPAYMENTS'>('HOLDINGS');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await apiService.getInvestorReport();
        setReport(response.content.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-4"></div>
      <p className="text-gray-500">Loading Portfolio...</p>
    </div>
  );

  if (!report) return <div className="text-red-500 p-8">Failed to load portfolio data.</div>;

  const totalInvested = report.investmentSummary.reduce((sum, item) => sum + item.amountInvested, 0);
  const totalCurrentValue = report.investmentSummary.reduce((sum, item) => sum + item.currentValue, 0);
  const absoluteReturn = totalCurrentValue - totalInvested;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Portfolio</h1>
          <p className="text-gray-500 text-sm">
            Report Period: {report.periodSelected.from} to {report.periodSelected.to}
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition-colors">
          <Download size={18} /> Download Statement
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 font-medium">Invested Value</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Briefcase size={20} /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">₹{totalInvested.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 font-medium">Current Value</h3>
            <div className="p-2 bg-green-50 text-green-600 rounded-lg"><TrendingUp size={20} /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">₹{totalCurrentValue.toLocaleString('en-IN')}</p>
          <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
            +₹{absoluteReturn.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-500 font-medium">Active Assets</h3>
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><PieChart size={20} /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{report.investmentSummary.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="border-b flex">
          <button
            onClick={() => setActiveTab('HOLDINGS')}
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
              activeTab === 'HOLDINGS' 
                ? 'border-accent text-accent bg-accent/5' 
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Holdings
          </button>
          <button
            onClick={() => setActiveTab('REPAYMENTS')}
            className={`px-6 py-3 font-medium text-sm transition-colors border-b-2 ${
              activeTab === 'REPAYMENTS' 
                ? 'border-accent text-accent bg-accent/5' 
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Repayment History
          </button>
        </div>

        <div className="p-0 overflow-x-auto">
          {activeTab === 'HOLDINGS' && (
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 border-b">
                <tr>
                  <th className="px-6 py-3 font-medium">Instrument</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium text-right">Invested</th>
                  <th className="px-6 py-3 font-medium text-right">Current Value</th>
                  <th className="px-6 py-3 font-medium text-right">Yield</th>
                  <th className="px-6 py-3 font-medium text-center">Maturity</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {report.investmentSummary.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No active investments found. Visit the Bonds Market to start investing.
                    </td>
                  </tr>
                ) : (
                  report.investmentSummary.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{item.issuerName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded border">{item.product}</span>
                          <span className="text-xs text-gray-500">{item.isinCode}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{item.dateOfInvestment}</td>
                      <td className="px-6 py-4 text-right font-medium">₹{item.amountInvested.toLocaleString('en-IN')}</td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">₹{item.currentValue.toLocaleString('en-IN')}</td>
                      <td className="px-6 py-4 text-right text-green-600 font-medium">{item.yield}%</td>
                      <td className="px-6 py-4 text-center text-gray-600">
                        <div className="flex items-center justify-center gap-1">
                          <Calendar size={14} /> {item.maturityDate}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}

          {activeTab === 'REPAYMENTS' && (
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 border-b">
                <tr>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Instrument</th>
                  <th className="px-6 py-3 font-medium text-right">Principal</th>
                  <th className="px-6 py-3 font-medium text-right">Interest</th>
                  <th className="px-6 py-3 font-medium text-right">Total</th>
                  <th className="px-6 py-3 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {report.repaymentSummary.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No repayment history available.
                    </td>
                  </tr>
                ) : (
                  report.repaymentSummary.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                           <Calendar size={14} />
                           {item.repaymentDate}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{item.instrumentName}</p>
                        <p className="text-xs text-gray-500">{item.isinId}</p>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-gray-600">
                        {item.principalAmount > 0 ? `₹${item.principalAmount.toLocaleString('en-IN')}` : '-'}
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-green-600">
                        +₹{item.interestAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">
                        ₹{item.totalAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === 'PAID' 
                            ? 'bg-green-100 text-green-700 border border-green-200' 
                            : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
