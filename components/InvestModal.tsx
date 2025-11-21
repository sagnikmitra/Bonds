
import React, { useState, useEffect } from 'react';
import { Instrument, CashFlowEntry } from '../types';
import { apiService } from '../services/api';
import { X, AlertCircle, CheckCircle, Calculator, CreditCard, ArrowRight, Loader2 } from 'lucide-react';

interface InvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  bond: Instrument;
}

type Step = 'INPUT' | 'REVIEW' | 'SUCCESS';

const InvestModal: React.FC<InvestModalProps> = ({ isOpen, onClose, bond }) => {
  const [step, setStep] = useState<Step>('INPUT');
  const [units, setUnits] = useState<number>(bond.lotSize);
  const [availableQty, setAvailableQty] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [cashflows, setCashflows] = useState<CashFlowEntry[]>([]);
  const [transactionId, setTransactionId] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('PAYMENT_GATEWAY');

  useEffect(() => {
    if (isOpen) {
      // Reset state on open
      setStep('INPUT');
      setUnits(bond.lotSize);
      setTransactionId(null);
      setCashflows([]);
      checkStock();
    }
  }, [isOpen, bond]);

  const checkStock = async () => {
    try {
      const qty = await apiService.checkAvailability(bond.isinId, 1); // Check general availability
      setAvailableQty(qty);
    } catch (err) {
      console.error("Failed to check stock", err);
    }
  };

  const handleCalculate = async () => {
    if (units < bond.lotSize) return;
    setLoading(true);
    try {
      const flows = await apiService.calculateTaxReturn(bond.isinId, units);
      setCashflows(flows);
      setStep('REVIEW');
    } catch (err) {
      console.error(err);
      alert("Failed to calculate returns");
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const txId = await apiService.purchaseBond(bond.isinId, units, paymentMethod);
      setTransactionId(txId);
      setStep('SUCCESS');
    } catch (err) {
      console.error(err);
      alert("Purchase failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const totalInvestment = units * bond.pricePerUnit;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Invest in Bond</h2>
            <p className="text-xs text-gray-500">{bond.isinId}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {step === 'INPUT' && (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-1">{bond.instrumentName}</h3>
                <div className="flex justify-between text-sm mt-3">
                  <span className="text-blue-700">Price per unit:</span>
                  <span className="font-bold text-blue-900">₹{bond.pricePerUnit.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-blue-700">Min Investment:</span>
                  <span className="font-bold text-blue-900">₹{(bond.pricePerUnit * bond.lotSize).toLocaleString('en-IN')}</span>
                </div>
                {availableQty !== null && (
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-blue-700">Available Qty:</span>
                    <span className="font-bold text-blue-900">{availableQty}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Units</label>
                <div className="flex items-center gap-4">
                  <input
                    type="number"
                    min={bond.lotSize}
                    value={units}
                    onChange={(e) => setUnits(parseInt(e.target.value) || 0)}
                    className="flex-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent text-lg font-semibold"
                  />
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Total Value</p>
                    <p className="text-xl font-bold text-gray-900">₹{totalInvestment.toLocaleString('en-IN')}</p>
                  </div>
                </div>
                {units < bond.lotSize && (
                  <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                    <AlertCircle size={12} /> Minimum lot size is {bond.lotSize}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 'REVIEW' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border">
                <div>
                  <p className="text-sm text-gray-500">Total Investment</p>
                  <p className="text-xl font-bold text-gray-900">₹{totalInvestment.toLocaleString('en-IN')}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Units</p>
                  <p className="text-xl font-bold text-gray-900">{units}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Calculator size={16} className="text-accent" /> Expected Cashflow
                </h4>
                <div className="border rounded-xl overflow-hidden text-sm">
                  <table className="w-full">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium">Date</th>
                        <th className="px-4 py-2 text-right font-medium">Pre-Tax</th>
                        <th className="px-4 py-2 text-right font-medium">Post-Tax</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {cashflows.map((cf, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2 text-gray-900">{cf.repaymentDate}</td>
                          <td className="px-4 py-2 text-right text-gray-600">₹{cf.preTaxReturnCashflow.toLocaleString()}</td>
                          <td className="px-4 py-2 text-right font-medium text-green-600">₹{cf.postTaxReturnCashflow.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setPaymentMethod('PAYMENT_GATEWAY')}
                    className={`px-4 py-3 border rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === 'PAYMENT_GATEWAY' ? 'border-accent bg-accent/5 text-accent' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard size={16} /> Online Payment
                  </button>
                  <button
                    onClick={() => setPaymentMethod('UTR')}
                    className={`px-4 py-3 border rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === 'UTR' ? 'border-accent bg-accent/5 text-accent' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    NEFT / RTGS
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 'SUCCESS' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h3>
              <p className="text-gray-500 mb-6">Your investment of ₹{totalInvestment.toLocaleString('en-IN')} has been initiated successfully.</p>
              <div className="bg-gray-50 p-4 rounded-xl inline-block border mb-6">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Transaction ID</p>
                <p className="text-lg font-mono font-bold text-gray-900">{transactionId}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t bg-white">
          {step === 'INPUT' && (
            <button
              onClick={handleCalculate}
              disabled={loading || units < bond.lotSize}
              className="w-full py-3 bg-accent text-white rounded-xl hover:bg-sky-600 transition-colors font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Calculate Returns'} <ArrowRight size={20} />
            </button>
          )}

          {step === 'REVIEW' && (
            <div className="flex gap-3">
              <button
                onClick={() => setStep('INPUT')}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold"
              >
                Back
              </button>
              <button
                onClick={handlePurchase}
                disabled={loading}
                className="flex-[2] py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Confirm & Pay'}
              </button>
            </div>
          )}

          {step === 'SUCCESS' && (
            <button
              onClick={onClose}
              className="w-full py-3 bg-primary text-white rounded-xl hover:bg-gray-800 transition-colors font-bold"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvestModal;
