
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import HomePage from './pages/HomePageWithPayment';
import LoginPage from './pages/LoginPage';
import KYCForms from './pages/KYCForms';
import AMLRiskAssessment from './pages/AMLRiskAssessment';
import CustomerManagement from './pages/CustomerManagement';
import IndividualKYCPMS from './forms/kyc/IndividualKYCPMS';
import CorporateKYCPMS from './forms/kyc/CorporateKYCPMS';
import IndividualKYCRealEstate from './forms/kyc/IndividualKYCRealEstate';
import CorporateKYCRealEstate from './forms/kyc/CorporateKYCRealEstate';
import IndividualRiskAssessment from './forms/risk/IndividualRiskAssessment';
import CorporateRiskAssessment from './forms/risk/CorporateRiskAssessment';
import PricingPage from './pages/PricingPage';
import CRAReport from './pages/CRAReport';
import { FormProvider } from './context/FormContext';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FormProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/kyc" element={
                  <ProtectedRoute>
                    <Header />
                    <KYCForms />
                  </ProtectedRoute>
                } />
                <Route path="/kyc/individual-pms" element={
                  <ProtectedRoute>
                    <Header />
                    <IndividualKYCPMS />
                  </ProtectedRoute>
                } />
                <Route path="/kyc/corporate-pms" element={
                  <ProtectedRoute>
                    <Header />
                    <CorporateKYCPMS />
                  </ProtectedRoute>
                } />
                <Route path="/kyc/individual-realestate" element={
                  <ProtectedRoute>
                    <Header />
                    <IndividualKYCRealEstate />
                  </ProtectedRoute>
                } />
                <Route path="/kyc/corporate-realestate" element={
                  <ProtectedRoute>
                    <Header />
                    <CorporateKYCRealEstate />
                  </ProtectedRoute>
                } />
                <Route path="/risk-assessment" element={
                  <ProtectedRoute>
                    <Header />
                    <AMLRiskAssessment />
                  </ProtectedRoute>
                } />
                <Route path="/risk-assessment/individual" element={
                  <ProtectedRoute>
                    <Header />
                    <IndividualRiskAssessment />
                  </ProtectedRoute>
                } />
                <Route path="/risk-assessment/corporate" element={
                  <ProtectedRoute>
                    <Header />
                    <CorporateRiskAssessment />
                  </ProtectedRoute>
                } />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/cra-report" element={
                  <ProtectedRoute>
                    <Header />
                    <CRAReport />
                  </ProtectedRoute>
                } />
                <Route path="/customer-management" element={
                  <ProtectedRoute>
                    <Header />
                    <CustomerManagement />
                  </ProtectedRoute>
                } />
              </Routes>
            </div>
          </Router>
        </FormProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;