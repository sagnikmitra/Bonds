
import React, { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import { Instrument } from '../types';
import { Search, Filter, ArrowRight, Star, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import InvestModal from './InvestModal';

const BondCard: React.FC<{ bond: Instrument; onInvest: (bond: Instrument) => void }> = ({ bond, onInvest }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded border">
              {bond.product}
            </span>
            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs font-medium rounded border border-blue-100">
              {bond.rating}
            </span>
          </div>
          <h3 className="font-bold text-gray-900 leading-tight line-clamp-2" title={bond.instrumentName}>
            {bond.instrumentName}
          </h3>
          <p className="text-xs text-gray-500 mt-1">{bond.isinId}</p>
        </div>
        <button className="text-gray-400 hover:text-yellow-400">
          <Star size={18} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500 mb-1">Yield</p>
          <p className="text-lg font-bold text-green-600">{bond.yield}%</p>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-500 mb-1">Min Invest</p>
          <p className="text-lg font-bold text-gray-900">
            ₹{(bond.pricePerUnit * bond.lotSize).toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div className="mt-auto space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Frequency</span>
          <span className="font-medium text-gray-900">{bond.interestPaymentFrequency}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Maturity</span>
          <span className="font-medium text-gray-900">
            {new Date(bond.maturityDate).toLocaleDateString('en-IN')}
          </span>
        </div>
        <div className="flex gap-2 mt-4">
          <button 
            onClick={() => navigate(`/bonds/${bond.isinId}`)}
            className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Eye size={16} /> Details
          </button>
          <button 
            onClick={() => onInvest(bond)}
            className="flex-1 py-2 bg-accent text-white rounded-lg hover:bg-sky-600 transition-colors font-medium flex items-center justify-center gap-2 group"
          >
            Invest
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

const BondList: React.FC = () => {
  const [bonds, setBonds] = useState<Instrument[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBond, setSelectedBond] = useState<Instrument | null>(null);

  useEffect(() => {
    const loadBonds = async () => {
      try {
        const response = await apiService.getInstruments();
        setBonds(response.content.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadBonds();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Bonds Market</h1>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by issuer, ISIN..." 
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
            />
          </div>
          <button className="px-4 py-2 border rounded-lg flex items-center gap-2 bg-white text-gray-600 hover:bg-gray-50">
            <Filter size={18} />
            Filter
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {bonds.map((bond) => (
            <BondCard key={bond.isinId} bond={bond} onInvest={setSelectedBond} />
          ))}
        </div>
      )}

      {selectedBond && (
        <InvestModal 
          isOpen={!!selectedBond} 
          onClose={() => setSelectedBond(null)} 
          bond={selectedBond} 
        />
      )}
    </div>
  );
};

export default BondList;
