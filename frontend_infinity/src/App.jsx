
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';

// Public Pages
import LandingPage from '@/pages/LandingPage';
import SignInSignUp from '@/pages/SignInSignUp';
import PricingPage from '@/pages/PricingPage';
import TechnologyPage from '@/pages/TechnologyPage';
import AboutPage from '@/pages/AboutPage';
import ChatPage from '@/pages/ChatPage';
import DemosPage from '@/pages/DemosPage';

// Feature Pages (Some might become protected or public depending on strategy)
import VisionCortexPage from '@/pages/VisionCortexPage';
import QuantumXPage from '@/pages/QuantumXPage';
import IntelligencePage from '@/pages/IntelligencePage';
import FuturePage from '@/pages/FuturePage';
import PredictPage from '@/pages/PredictPage';
import SimulationPage from '@/pages/SimulationPage';
import MyAIPage from '@/pages/MyAIPage'; // NEW IMPORT

// Protected Pages
import DashboardPage from '@/pages/DashboardPage';
import AdminPage from '@/pages/AdminPage';
import AgentCreatorPage from '@/pages/AgentCreatorPage'; // Keeping for legacy reference or redirect
import WorkflowBuilderPage from '@/pages/WorkflowBuilderPage';
import InvestorPage from '@/pages/InvestorPage';

// Industry Pages
import RealEstatePage from '@/pages/industries/RealEstatePage';
import FinancePage from '@/pages/industries/FinancePage';
import HealthcarePage from '@/pages/industries/HealthcarePage';
import EcommercePage from '@/pages/industries/EcommercePage';
import TechIndustryPage from '@/pages/industries/TechnologyPage';
import ManufacturingPage from '@/pages/industries/ManufacturingPage';
import EnergyPage from '@/pages/industries/EnergyPage';
import LegalPage from '@/pages/industries/LegalPage';
import CryptoPage from '@/pages/industries/CryptoPage';

// Providers
import { Toaster } from '@/components/ui/toaster';
import { AdminProvider } from '@/lib/AdminProvider.jsx';
import { AuthProvider } from '@/lib/AuthContext.jsx';
import { ThemeProvider } from '@/components/ThemeProvider';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <AuthProvider>
          <AdminProvider>
            <Routes>
              {/* Public Routes */}
              <Route element={<Layout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/technology" element={<TechnologyPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/demos" element={<DemosPage />} />
                
                {/* Feature Landing Pages (Public Teasers) */}
                <Route path="/vision-cortex" element={<VisionCortexPage />} />
                <Route path="/quantum-x-builder" element={<QuantumXPage />} />
                <Route path="/intelligence" element={<IntelligencePage />} />
                <Route path="/future" element={<FuturePage />} />
                <Route path="/predict" element={<PredictPage />} />
                <Route path="/simulation" element={<SimulationPage />} />
                
                {/* New MY AI Page */}
                <Route path="/my-ai" element={
                  <ProtectedRoute allowedRoles={['user', 'admin', 'investor']}>
                    <MyAIPage />
                  </ProtectedRoute>
                } />

                {/* Industry Pages */}
                <Route path="/intelligence/real-estate" element={<RealEstatePage />} />
                <Route path="/intelligence/finance" element={<FinancePage />} />
                <Route path="/intelligence/healthcare" element={<HealthcarePage />} />
                <Route path="/intelligence/ecommerce" element={<EcommercePage />} />
                <Route path="/intelligence/technology" element={<TechIndustryPage />} />
                <Route path="/intelligence/manufacturing" element={<ManufacturingPage />} />
                <Route path="/intelligence/energy" element={<EnergyPage />} />
                <Route path="/intelligence/legal" element={<LegalPage />} />
                <Route path="/intelligence/crypto" element={<CryptoPage />} />
                
                {/* Protected User Routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute allowedRoles={['user', 'admin', 'investor']}>
                    <DashboardPage />
                  </ProtectedRoute>
                } />
                <Route path="/agent-creator" element={
                  <ProtectedRoute allowedRoles={['user', 'admin']}>
                    <AgentCreatorPage />
                  </ProtectedRoute>
                } />
                <Route path="/workflow-builder" element={
                  <ProtectedRoute allowedRoles={['user', 'admin']}>
                    <WorkflowBuilderPage />
                  </ProtectedRoute>
                } />
              </Route>
              
              {/* Authentication */}
              <Route path="/auth" element={<SignInSignUp />} />
              
              {/* Admin Routes - Full Page */}
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminPage />
                </ProtectedRoute>
              } />

              {/* Investor Routes */}
              <Route path="/investor" element={
                <ProtectedRoute allowedRoles={['investor', 'admin']}>
                  <InvestorPage />
                </ProtectedRoute>
              } />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster />
            <PWAInstallPrompt />
          </AdminProvider>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
