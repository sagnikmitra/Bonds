
import React, { useEffect, useState } from 'react';
import { apiService } from '../services/api';
import { DashboardData } from '../types';
import { TrendingUp, Wallet, PieChart, DollarSign, Plus, ExternalLink } from 'lucide-react';
import AddFundsModal from './AddFundsModal';

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; trend?: string; highlight?: boolean }> = ({ 
  title, value, icon: Icon, trend, highlight 
}) => (
  <div className={`p-6 rounded-xl border shadow-sm ${highlight ? 'bg-gradient-to-br from-blue-900 to-blue-800 text-white' : 'bg-white'}`}>
    <div className="flex items-start justify-between">
      <div>
        <p className={`text-sm font-medium mb-1 ${highlight ? 'text-blue-100' : 'text-gray-500'}`}>{title}</p>
        <h3 className={`text-2xl font-bold ${highlight ? 'text-white' : 'text-gray-900'}`}>{value}</h3>
        {trend && <p className={`text-sm mt-1 ${highlight ? 'text-blue-200' : 'text-green-600'}`}>{trend}</p>}
      </div>
      <div className={`p-3 rounded-lg ${highlight ? 'bg-white/10 text-white' : 'bg-gray-50 text-accent'}`}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAddFunds, setShowAddFunds] = useState(false);

  const loadData = async () => {
    try {
      const response = await apiService.getDashboard();
      setData(response.content.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleWLRedirect = async () => {
    try {
      const response = await apiService.getInvestorSessionToken();
      const { sessionId, partnerId } = response.content.data;
      const redirectUrl = `https://altifiuat.in/partner?sessionId=${sessionId}&partnerId=${partnerId}&redirectUrl=${encodeURIComponent(window.location.href)}`;
      window.open(redirectUrl, '_blank');
    } catch (error) {
      console.error('Failed to get session token', error);
      alert('Could not start session');
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64">Loading dashboard...</div>;
  if (!data) return <div className="text-red-500">Failed to load data</div>;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Investment Overview</h1>
        <div className="flex gap-3">
          <button 
            onClick={handleWLRedirect}
            className="px-4 py-2 border border-accent text-accent bg-accent/5 rounded-lg hover:bg-accent/10 transition-colors font-medium flex items-center gap-2"
          >
            <ExternalLink size={18} /> Open in AltiFi
          </button>
          <button 
            onClick={() => setShowAddFunds(true)}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center gap-2"
          >
            <Plus size={18} /> Add Funds
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatCard 
          title="Wallet Balance" 
          value={formatCurrency(data.walletBalance || 0)} 
          icon={Wallet}
          highlight
        />
        <StatCard 
          title="Total Investment" 
          value={formatCurrency(data.totalInvestments)} 
          icon={PieChart} 
        />
        <StatCard 
          title="Current Value" 
          value={formatCurrency(data.totalCurrentValue)} 
          icon={TrendingUp}
          trend={`+${formatCurrency(data.totalGains)} Gains`}
        />
        <StatCard 
          title="Earnings Till Date" 
          value={formatCurrency(data.earningsTillDate)} 
          icon={DollarSign} 
        />
        <StatCard 
          title="Avg Yield" 
          value={`${data.averageYield.toFixed(2)}%`} 
          icon={TrendingUp} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm lg:col-span-2">
          <h3 className="text-lg font-bold mb-4">Portfolio Allocation</h3>
          <div className="space-y-4">
            {data.portfolioByProduct.map((item) => (
              <div key={item.product} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-12 rounded-full ${item.product === 'NCD' ? 'bg-accent' : 'bg-indigo-500'}`}></div>
                  <div>
                    <p className="font-medium text-gray-900">{item.product}</p>
                    <p className="text-sm text-gray-500">{item.count} Instruments</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{formatCurrency(item.totalAmount)}</p>
                  <p className="text-sm text-gray-500">{item.percentage.toFixed(1)}%</p>
                </div>
              </div>
            ))}
            {data.portfolioByProduct.every(i => i.totalAmount === 0) && (
                <p className="text-center text-gray-500 py-4">No active investments.</p>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button 
              onClick={() => setShowAddFunds(true)}
              className="w-full py-2.5 px-4 bg-gray-50 text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Plus size={16} /> Add Funds
            </button>
            <button className="w-full py-2.5 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              Download Report
            </button>
            <button className="w-full py-2.5 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              View Transaction History
            </button>
          </div>
        </div>
      </div>

      <AddFundsModal 
        isOpen={showAddFunds} 
        onClose={() => setShowAddFunds(false)} 
        onSuccess={loadData}
      />
    </div>
  );
};

export default Dashboard;
