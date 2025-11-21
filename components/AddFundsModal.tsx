
import React, { useState } from 'react';
import { apiService } from '../services/api';
import { X, CreditCard, CheckCircle, Loader2, ArrowRight } from 'lucide-react';

interface AddFundsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddFundsModal: React.FC<AddFundsModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [amount, setAmount] = useState<number>(10000);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleAddFunds = async () => {
    if (amount <= 0) return;
    setLoading(true);
    try {
      await apiService.addFunds(amount);
      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setSuccess(false); // Reset for next time
      }, 1500);
    } catch (err) {
      console.error(err);
      alert("Failed to add funds");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Add Funds to Wallet</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Funds Added!</h3>
              <p className="text-gray-500">Your wallet has been updated successfully.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount to Add</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">₹</span>
                  <input
                    type="number"
                    min="100"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                    className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent text-lg font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="px-4 py-3 border border-accent bg-accent/5 text-accent rounded-xl text-sm font-medium flex items-center justify-center gap-2">
                    <CreditCard size={16} /> UPI / Netbanking
                  </button>
                  <button className="px-4 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-50">
                    NEFT / RTGS
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddFunds}
                disabled={loading || amount <= 0}
                className="w-full py-3 bg-primary text-white rounded-xl hover:bg-gray-800 transition-colors font-bold text-lg disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Proceed to Pay'} 
                {!loading && <ArrowRight size={20} />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddFundsModal;
