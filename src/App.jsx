import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PackagesPage from './pages/PackagesPage';
import MentorsPage from './pages/MentorsPage';
import EligibilityQuizPage from './pages/EligibilityQuizPage';
import ParentsHubPage from './pages/ParentsHubPage';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/mentors" element={<MentorsPage />} />
            <Route path="/quiz" element={<EligibilityQuizPage />} />
            <Route path="/parents" element={<ParentsHubPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
}
