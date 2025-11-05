import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Building, Shield, AlertTriangle } from 'lucide-react';

const AMLRiskAssessment = () => {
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
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>AML Risk Assessment</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            Anti-Money Laundering Risk Assessment
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive risk evaluation tools with automated scoring based on 
            UAE AML regulations and FATF standards
          </p>
        </div>

        {/* Risk Assessment Options */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Link 
            to="/risk-assessment/individual"
            className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-red-300 transform hover:-translate-y-2"
          >
            <div className="flex items-center space-x-6 mb-8">
              <div className="p-5 bg-gradient-to-br from-red-100 to-red-200 rounded-xl group-hover:from-red-200 group-hover:to-red-300 transition-all duration-300">
                <User className="h-10 w-10 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>Individual Client</h3>
                <p className="text-gray-600">Personal risk assessment</p>
              </div>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">14 comprehensive sections</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">Real-time risk scoring (1-5 scale)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">FATF country risk integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">PEP & sanctions screening</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-bold text-gray-800 mb-3">Assessment Categories:</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Customer Identity & Geographic Risk</p>
                <p>• Source of Funds & Transaction Analysis</p>
                <p>• PEP Status & Sanctions Screening</p>
                <p>• Behavioral & Reputational Risk</p>
              </div>
            </div>
          </Link>

          <Link 
            to="/risk-assessment/corporate"
            className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-red-300 transform hover:-translate-y-2"
          >
            <div className="flex items-center space-x-6 mb-8">
              <div className="p-5 bg-gradient-to-br from-red-100 to-red-200 rounded-xl group-hover:from-red-200 group-hover:to-red-300 transition-all duration-300">
                <Building className="h-10 w-10 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>Corporate Client</h3>
                <p className="text-gray-600">Business entity risk assessment</p>
              </div>
            </div>
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">14 comprehensive sections</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">UBO transparency analysis</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">Business activity risk evaluation</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">Regulatory compliance checking</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-bold text-gray-800 mb-3">Assessment Categories:</h4>
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Entity Structure & Ownership</p>
                <p>• Business Activity & Sector Risk</p>
                <p>• Geographic & Regulatory Risk</p>
                <p>• Transaction Patterns & Behavior</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Risk Scoring Information */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mt-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            Risk Scoring Framework
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-green-50 rounded-xl border-2 border-green-200 hover:border-green-300 transition-colors">
              <div className="text-3xl font-bold text-green-600 mb-3">1.0 - 2.5</div>
              <div className="font-bold text-green-800 mb-3 text-lg">Low Risk</div>
              <div className="text-sm text-green-700 leading-relaxed">
                Standard monitoring and documentation required
              </div>
            </div>
            <div className="text-center p-6 bg-yellow-50 rounded-xl border-2 border-yellow-200 hover:border-yellow-300 transition-colors">
              <div className="text-3xl font-bold text-yellow-600 mb-3">2.6 - 3.5</div>
              <div className="font-bold text-yellow-800 mb-3 text-lg">Medium Risk</div>
              <div className="text-sm text-yellow-700 leading-relaxed">
                Enhanced due diligence and regular review
              </div>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-xl border-2 border-red-200 hover:border-red-300 transition-colors">
              <div className="text-3xl font-bold text-red-600 mb-3">3.6 - 5.0</div>
              <div className="font-bold text-red-800 mb-3 text-lg">High Risk</div>
              <div className="text-sm text-red-700 leading-relaxed">
                Intensive monitoring and senior approval required
              </div>
            </div>
          </div>
        </div>

        {/* FATF Compliance Notice */}
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl border border-teal-200 p-8 mt-8">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="h-8 w-8 text-teal-600 mt-1" />
            <div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">FATF Compliance Integration</h4>
              <p className="text-gray-600 leading-relaxed">
                Our risk assessment framework automatically incorporates FATF country risk classifications, 
                ensuring your compliance with international AML standards and UAE regulatory requirements.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AMLRiskAssessment;