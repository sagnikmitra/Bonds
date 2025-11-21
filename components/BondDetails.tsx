
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import { InstrumentDetail, EntityInfo } from '../types';
import { ArrowLeft, Calendar, FileText, AlertCircle, Building, TrendingUp, ShieldCheck, Briefcase, ArrowRight } from 'lucide-react';
import InvestModal from './InvestModal';

const BondDetails: React.FC = () => {
  const { isinId } = useParams<{ isinId: string }>();
  const navigate = useNavigate();
  const [details, setDetails] = useState<InstrumentDetail | null>(null);
  const [entity, setEntity] = useState<EntityInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'SCHEDULE' | 'ISSUER'>('OVERVIEW');

  useEffect(() => {
    if (!isinId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const [bondRes, entityRes] = await Promise.all([
          apiService.getInstrumentDetails(isinId),
          apiService.getEntityInfo(isinId)
        ]);
        setDetails(bondRes.content.data.instrument);
        setEntity(entityRes.content.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isinId]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-4"></div>
      <p className="text-gray-500">Loading Bond Details...</p>
    </div>
  );

  if (!details || !entity) return <div className="text-center py-12 text-gray-500">Bond not found.</div>;

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="max-w-5xl mx-auto pb-20">
      {/* Header */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <ArrowLeft size={20} /> Back to Market
      </button>

      <div className="bg-white rounded-2xl border shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-100">{details.product}</span>
              <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold border border-green-100">{details.rating} Rated</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{details.instrumentName}</h1>
            <p className="text-gray-500 text-sm">ISIN: {details.isinId}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500 mb-1">Yield to Maturity</p>
            <p className="text-3xl font-bold text-green-600">{details.yield}%</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-6 border-t">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Price Per Unit</p>
            <p className="font-semibold text-gray-900">{formatCurrency(details.pricePerUnit)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Min Investment</p>
            <p className="font-semibold text-gray-900">{formatCurrency(details.pricePerUnit * details.lotSize)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Frequency</p>
            <p className="font-semibold text-gray-900">{details.interestPaymentFrequency}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Maturity</p>
            <p className="font-semibold text-gray-900">{new Date(details.maturityDate).toLocaleDateString('en-IN')}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden min-h-[400px]">
        <div className="flex border-b">
          {[
            { id: 'OVERVIEW', label: 'Overview', icon: FileText },
            { id: 'SCHEDULE', label: 'Repayment Schedule', icon: Calendar },
            { id: 'ISSUER', label: 'Issuer Details', icon: Building },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
                  activeTab === tab.id ? 'border-accent text-accent bg-accent/5' : 'border-transparent text-gray-500 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} /> {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><Briefcase size={20} className="text-gray-400"/> Key Information</h3>
                  <dl className="divide-y text-sm">
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Type of NCD</dt><dd className="font-medium">{details.typeOfNcd}</dd></div>
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Mode of Issue</dt><dd className="font-medium">{details.modeOfIssue}</dd></div>
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Face Value</dt><dd className="font-medium">{formatCurrency(details.faceValue)}</dd></div>
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Coupon Rate</dt><dd className="font-medium">{details.coupon}%</dd></div>
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Date of Issue</dt><dd className="font-medium">{new Date(details.dateOfIssue).toLocaleDateString('en-IN')}</dd></div>
                  </dl>
                </div>
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg flex items-center gap-2"><ShieldCheck size={20} className="text-gray-400"/> Security & Trustee</h3>
                  <dl className="divide-y text-sm">
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Security Cover</dt><dd className="font-medium">{details.securityCover || 'N/A'}</dd></div>
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Debenture Trustee</dt><dd className="font-medium text-right">{details.debentureTrusteeName || 'N/A'}</dd></div>
                    <div className="py-3 flex justify-between"><dt className="text-gray-500">Exchange</dt><dd className="font-medium">{details.exchangeType}</dd></div>
                  </dl>
                  
                  <div className="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-100">
                    <h4 className="text-yellow-800 font-medium flex items-center gap-2 text-sm"><AlertCircle size={16}/> Risk Note</h4>
                    <p className="text-xs text-yellow-700 mt-1">
                      Corporate bonds carry credit risk. Past performance is not indicative of future returns. Please read the Information Memorandum carefully before investing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'SCHEDULE' && (
            <div>
              <h3 className="font-semibold text-lg mb-4">Expected Cash Flows</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Payment Date</th>
                      <th className="px-4 py-3 font-medium">Type</th>
                      <th className="px-4 py-3 font-medium text-right">Amount Per Unit</th>
                      <th className="px-4 py-3 font-medium text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {details.instrumentRepaymentSchedules.map((schedule) => (
                      <tr key={schedule.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-900">{new Date(schedule.repaymentDate).toLocaleDateString('en-IN')}</td>
                        <td className="px-4 py-3 text-gray-600">
                          {schedule.principal > 0 ? 'Principal + Interest' : 'Interest'}
                        </td>
                        <td className="px-4 py-3 text-right font-medium">
                          {formatCurrency(schedule.principal + schedule.interest)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs ${schedule.paid ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {schedule.paid ? 'Paid' : 'Scheduled'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'ISSUER' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{entity.basicInfo.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{entity.basicInfo.briefNote}</p>
                <div className="mt-4 flex gap-6 text-sm text-gray-500">
                  <span>Incorporated: {entity.basicInfo.incorporationDate}</span>
                  {entity.basicInfo.link && (
                    <a href={entity.basicInfo.link} target="_blank" rel="noreferrer" className="text-accent hover:underline">Visit Website</a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl border">
                  <p className="text-xs text-gray-500 mb-1">Total Assets</p>
                  <p className="font-bold text-gray-900">{formatCurrency(entity.financialInfo.totalAssets)}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border">
                  <p className="text-xs text-gray-500 mb-1">Revenue ({entity.financialInfo.year})</p>
                  <p className="font-bold text-gray-900">{formatCurrency(entity.financialInfo.revenue)}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border">
                  <p className="text-xs text-gray-500 mb-1">Net Worth</p>
                  <p className="font-bold text-gray-900">{formatCurrency(entity.financialInfo.networth)}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border">
                  <p className="text-xs text-gray-500 mb-1">Profit After Tax</p>
                  <p className="font-bold text-green-600">{formatCurrency(entity.financialInfo.profitAfterTax)}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg md:hidden z-10">
        <button
          onClick={() => setIsInvestModalOpen(true)}
          className="w-full py-3 bg-accent text-white rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
        >
          Invest Now
        </button>
      </div>

      {/* Desktop CTA */}
      <div className="hidden md:flex justify-end mt-6">
        <button
          onClick={() => setIsInvestModalOpen(true)}
          className="px-8 py-3 bg-accent text-white rounded-xl font-bold text-lg shadow-lg hover:bg-sky-600 hover:-translate-y-1 transition-all flex items-center gap-2"
        >
          Invest Now <ArrowRight size={20} />
        </button>
      </div>

      <InvestModal
        isOpen={isInvestModalOpen}
        onClose={() => setIsInvestModalOpen(false)}
        bond={details}
      />
    </div>
  );
};

export default BondDetails;
