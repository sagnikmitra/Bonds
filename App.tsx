
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import BondList from './components/BondList';
import BondDetails from './components/BondDetails';
import InvestorRegistration from './components/InvestorRegistration';
import Portfolio from './components/Portfolio';
import KYCVerification from './components/KYCVerification';
import ApiOverview from './components/ApiOverview';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bonds" element={<BondList />} />
          <Route path="/bonds/:isinId" element={<BondDetails />} />
          <Route path="/register" element={<InvestorRegistration />} />
          <Route path="/kyc" element={<KYCVerification />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/api-docs" element={<ApiOverview />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
