
import React, { useState } from 'react';
import { apiService } from '../services/api';
import { InvestorRegistrationRequest } from '../types';
import { CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InvestorRegistration: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<InvestorRegistrationRequest>({
    referenceInfo: { userIdentifier: `USER_${Date.now()}` },
    investorType: "INDIVIDUAL",
    investorPersonalDetails: {
      name: "",
      mobileNo: "",
      email: "",
      dateOfBirth: "",
      genderType: "Male",
      citizenshipCountry: "IN",
      vectors: [
        { type: "PANCARD", identifierNumber: "" },
        { type: "AADHAAR", identifierNumber: "" }
      ],
      addressDetails: [
        { type: "PERMANENT", line1: "", city: "", state: "", pincode: "", country: "IN" }
      ]
    },
    bankInfo: [
      { accountNumber: "", ifscCode: "", bankName: "", primaryAccount: true }
    ]
  });

  const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      investorPersonalDetails: {
        ...prev.investorPersonalDetails,
        [name]: value
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiService.registerInvestor(formData);
      // Redirect to KYC flow instead of just showing success message
      navigate('/kyc');
    } catch (err) {
      console.error(err);
      alert("Registration failed");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Register New Investor</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input 
                required
                name="name"
                value={formData.investorPersonalDetails.name}
                onChange={handlePersonalChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
                placeholder="As per PAN"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input 
                required
                type="date"
                name="dateOfBirth"
                value={formData.investorPersonalDetails.dateOfBirth}
                onChange={handlePersonalChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                required
                type="email"
                name="email"
                value={formData.investorPersonalDetails.email}
                onChange={handlePersonalChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile No</label>
              <input 
                required
                name="mobileNo"
                value={formData.investorPersonalDetails.mobileNo}
                onChange={handlePersonalChange}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
                placeholder="+91..."
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Identity Vectors</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
              <input 
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent uppercase"
                onChange={(e) => {
                  const newVectors = [...formData.investorPersonalDetails.vectors];
                  newVectors[0].identifierNumber = e.target.value.toUpperCase();
                  setFormData(prev => ({ ...prev, investorPersonalDetails: { ...prev.investorPersonalDetails, vectors: newVectors }}));
                }}
                placeholder="ABCDE1234F"
                maxLength={10}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number</label>
              <input 
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
                onChange={(e) => {
                  const newVectors = [...formData.investorPersonalDetails.vectors];
                  newVectors[1].identifierNumber = e.target.value;
                  setFormData(prev => ({ ...prev, investorPersonalDetails: { ...prev.investorPersonalDetails, vectors: newVectors }}));
                }}
                placeholder="12 digit number"
                maxLength={12}
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="font-semibold text-lg border-b pb-2">Bank Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Account Number</label>
              <input 
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent"
                onChange={(e) => {
                  const newBank = [...formData.bankInfo];
                  newBank[0].accountNumber = e.target.value;
                  setFormData(prev => ({ ...prev, bankInfo: newBank }));
                }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">IFSC Code</label>
              <input 
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent uppercase"
                onChange={(e) => {
                  const newBank = [...formData.bankInfo];
                  newBank[0].ifscCode = e.target.value.toUpperCase();
                  setFormData(prev => ({ ...prev, bankInfo: newBank }));
                }}
                placeholder="SBIN000..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button type="button" className="px-6 py-2 border rounded-lg text-gray-700 hover:bg-gray-50 font-medium">
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-sky-600 transition-colors font-medium disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Submit & Proceed to KYC'}
            {!loading && <ArrowRight size={20} />}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvestorRegistration;
