import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building, User, Home, Gem } from 'lucide-react';

const KYCForms = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center text-teal-600 hover:text-teal-700 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="h-6 w-px bg-gray-300"></div>
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>KYC Forms</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            Know Your Customer Forms
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the appropriate KYC form based on your client type and business sector
          </p>
        </div>

        {/* Form Categories */}
        <div className="space-y-8">
          {/* Precious Metals & Stones */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-8 py-6">
              <div className="flex items-center space-x-4">
                <Gem className="h-8 w-8 text-white" />
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                  Precious Metals & Stones (PMS)
                </h3>
              </div>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Link 
                  to="/kyc/individual-pms"
                  className="group p-8 border-2 border-gray-200 rounded-xl hover:border-yellow-400 hover:bg-yellow-50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-4 bg-yellow-100 rounded-xl group-hover:bg-yellow-200 transition-colors">
                      <User className="h-8 w-8 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Individual Client</h4>
                      <p className="text-sm text-gray-600">Personal KYC for PMS transactions</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Complete 13-section form for individual clients purchasing precious metals, 
                    stones, jewelry, or bullion with comprehensive documentation requirements.
                  </p>
                </Link>

                <Link 
                  to="/kyc/corporate-pms"
                  className="group p-8 border-2 border-gray-200 rounded-xl hover:border-yellow-400 hover:bg-yellow-50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-4 bg-yellow-100 rounded-xl group-hover:bg-yellow-200 transition-colors">
                      <Building className="h-8 w-8 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Corporate Client</h4>
                      <p className="text-sm text-gray-600">Business KYC for PMS transactions</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Comprehensive 14-section form for corporate entities engaged in 
                    precious metals and stones trading with UBO verification.
                  </p>
                </Link>
              </div>
            </div>
          </div>

          {/* Real Estate */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-teal-500 to-blue-600 px-8 py-6">
              <div className="flex items-center space-x-4">
                <Home className="h-8 w-8 text-white" />
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                  Real Estate
                </h3>
              </div>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <Link 
                  to="/kyc/individual-realestate"
                  className="group p-8 border-2 border-gray-200 rounded-xl hover:border-teal-400 hover:bg-teal-50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-4 bg-teal-100 rounded-xl group-hover:bg-teal-200 transition-colors">
                      <User className="h-8 w-8 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Individual Client</h4>
                      <p className="text-sm text-gray-600">Personal real estate KYC</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Detailed 13-section form for individual property purchases, 
                    investments, and real estate transactions with compliance verification.
                  </p>
                </Link>

                <Link 
                  to="/kyc/corporate-realestate"
                  className="group p-8 border-2 border-gray-200 rounded-xl hover:border-teal-400 hover:bg-teal-50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-4 bg-teal-100 rounded-xl group-hover:bg-teal-200 transition-colors">
                      <Building className="h-8 w-8 text-teal-600" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Corporate Client</h4>
                      <p className="text-sm text-gray-600">Business real estate KYC</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Comprehensive 14-section form for corporate real estate investments, 
                    commercial property acquisitions, and business transactions.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mt-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            Compliance Made Simple
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-teal-600 mb-3 group-hover:scale-110 transition-transform">4</div>
              <div className="text-sm text-gray-600 font-medium">KYC Form Types</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-red-600 mb-3 group-hover:scale-110 transition-transform">14</div>
              <div className="text-sm text-gray-600 font-medium">Assessment Sections</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-blue-600 mb-3 group-hover:scale-110 transition-transform">100%</div>
              <div className="text-sm text-gray-600 font-medium">UAE Compliant</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold text-purple-600 mb-3 group-hover:scale-110 transition-transform">24/7</div>
              <div className="text-sm text-gray-600 font-medium">System Availability</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default KYCForms;