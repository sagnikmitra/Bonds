
import React, { useState } from 'react';
import { apiService } from '../services/api';
import { CKYCStatus } from '../types';
import { CheckCircle, Search, ShieldCheck, UserCheck, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const KYCVerification: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'CKYC' | 'AADHAAR' | 'SUCCESS'>('CKYC');
  const [pan, setPan] = useState('');
  const [dob, setDob] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [loading, setLoading] = useState(false);
  const [ckycData, setCkycData] = useState<CKYCStatus | null>(null);

  const handleCkycSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiService.getCkycSearch(pan, dob);
      setCkycData(response.content.data);
      // Simulate flow: if CKYC found, go to success/review, else Aadhaar
      if (response.content.data.status === 'Active') {
        setStep('SUCCESS');
      } else {
        setStep('AADHAAR');
      }
    } catch (err) {
      console.error(err);
      // Fallback to Aadhaar if CKYC fails
      setStep('AADHAAR');
    } finally {
      setLoading(false);
    }
  };

  const handleAadhaarVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiService.verifyAadhaar(aadhaar);
      setStep('SUCCESS');
    } catch (err) {
      console.error(err);
      alert("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">KYC Verification</h1>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-gray-50 border-b px-6 py-4 flex justify-between items-center">
          <div className={`flex items-center gap-2 ${step === 'CKYC' ? 'text-accent font-bold' : 'text-green-600'}`}>
            <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs">1</div>
            <span>CKYC Check</span>
          </div>
          <div className="w-12 h-px bg-gray-300"></div>
          <div className={`flex items-center gap-2 ${step === 'AADHAAR' ? 'text-accent font-bold' : step === 'SUCCESS' ? 'text-green-600' : 'text-gray-400'}`}>
            <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs">2</div>
            <span>Digilocker</span>
          </div>
          <div className="w-12 h-px bg-gray-300"></div>
          <div className={`flex items-center gap-2 ${step === 'SUCCESS' ? 'text-accent font-bold' : 'text-gray-400'}`}>
            <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs">3</div>
            <span>Done</span>
          </div>
        </div>

        <div className="p-8">
          {step === 'CKYC' && (
            <form onSubmit={handleCkycSearch} className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-50 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Let's check your KYC status</h2>
                <p className="text-gray-500">Enter your PAN and Date of Birth to fetch your CKYC record.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
                <input 
                  required
                  value={pan}
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent uppercase"
                  placeholder="ABCDE1234F"
                  maxLength={10}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                <input 
                  required
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading || pan.length !== 10 || !dob}
                className="w-full py-3 bg-accent text-white rounded-lg hover:bg-sky-600 transition-colors font-bold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Check Status'}
              </button>
            </form>
          )}

          {step === 'AADHAAR' && (
            <form onSubmit={handleAadhaarVerify} className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck size={32} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Verify with Aadhaar</h2>
                <p className="text-gray-500">We couldn't find a valid CKYC record. Please verify using Aadhaar.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number</label>
                <input 
                  required
                  value={aadhaar}
                  onChange={(e) => setAadhaar(e.target.value)}
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
                  placeholder="12 digit UID"
                  maxLength={12}
                />
              </div>

              <button 
                type="submit" 
                disabled={loading || aadhaar.length !== 12}
                className="w-full py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'Verify Aadhaar'}
              </button>
            </form>
          )}

          {step === 'SUCCESS' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                <UserCheck size={40} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">KYC Completed!</h2>
              <p className="text-gray-500 mb-8">Your account has been verified successfully. You can now start investing.</p>
              
              {ckycData && (
                <div className="bg-gray-50 p-4 rounded-lg border inline-block text-left mb-8">
                  <p className="text-sm text-gray-500">Verified Name</p>
                  <p className="font-bold text-gray-900">{ckycData.name}</p>
                  <p className="text-sm text-gray-500 mt-2">Status</p>
                  <p className="font-bold text-green-600">{ckycData.status}</p>
                </div>
              )}

              <button 
                onClick={() => navigate('/bonds')}
                className="w-full py-3 bg-primary text-white rounded-lg hover:bg-gray-800 transition-colors font-bold flex items-center justify-center gap-2"
              >
                Browse Bonds <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KYCVerification;
