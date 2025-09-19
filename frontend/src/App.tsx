import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './pages/Dashboard';
import MarketData from './pages/MarketData';
import Indicators from './pages/Indicators';
import Signals from './pages/Signals';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import './App.css';

const { Content } = Layout;

const App: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar />
      <Layout>
        <Header />
        <Content style={{ margin: '16px', background: '#fff', borderRadius: '8px' }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/market" element={<MarketData />} />
            <Route path="/indicators" element={<Indicators />} />
            <Route path="/signals" element={<Signals />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;

