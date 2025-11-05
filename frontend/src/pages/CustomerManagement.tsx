import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Download, Eye, User, Building, FileText, Calendar, Shield, Edit, Paperclip, Image } from 'lucide-react';
import { useFormContext } from '../context/FormContext';
import FormViewer from '../components/FormViewer';
import CRAReportViewer from '../components/CRAReportViewer';
import EditSubmissionModal from '../components/EditSubmissionModal';
import { getFileCountFromFormData } from '../utils/fileUtils';

const CustomerManagement = () => {
  const { submissions, loading, updateSubmission } = useFormContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [activeTab, setActiveTab] = useState<'kyc' | 'risk' | 'cra'>('kyc');
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [editingSubmission, setEditingSubmission] = useState<any>(null);

  // Debug logging
  React.useEffect(() => {
    console.log('Customer Management - Loading:', loading);
    console.log('Customer Management - Submissions:', submissions);
    console.log('Customer Management - Submissions count:', submissions.length);
  }, [loading, submissions]);

  // Filter submissions based on active tab
  const tabFilteredSubmissions = submissions.filter(submission => {
    return submission.type === activeTab;
  });

  const filteredSubmissions = tabFilteredSubmissions.filter(submission => {
    const matchesSearch = submission.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || submission.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getRiskBadgeColor = (score: number) => {
    if (score <= 2.5) return 'bg-green-100 text-green-800 border-green-200';
    if (score <= 3.5) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getRiskLabel = (score: number) => {
    if (score <= 2.5) return 'Low Risk';
    if (score <= 3.5) return 'Medium Risk';
    return 'High Risk';
  };

  const getFileCount = (data: any): number => {
    return getFileCountFromFormData(data);
  };
  const viewSubmissionDetails = (submission: any) => {
    setSelectedSubmission(submission);
  };

  const closeModal = () => {
    setSelectedSubmission(null);
  };

  const handleEditSubmission = (submission: any) => {
    setEditingSubmission(submission);
  };

  const handleSaveEdit = async (updatedData: any) => {
    try {
      await updateSubmission(editingSubmission.id, {
        clientName: updatedData.clientName,
        data: updatedData.data
      });
      setEditingSubmission(null);
    } catch (error) {
      console.error('Error updating submission:', error);
      alert('Failed to update submission. Please try again.');
    }
  };

  const handleCancelEdit = () => {
    setEditingSubmission(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center text-teal-600 hover:text-teal-700 transition-colors">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>Customer Management</h1>
            </div>
          </div>
        </header>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your submissions...</p>
            <p className="text-xs text-gray-500 mt-2">Please wait while we fetch your data</p>
          </div>
        </div>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>Customer Management</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
            Client Database & Document Management
          </h2>
          <p className="text-lg text-gray-600">
            Access and manage all submitted KYC forms and risk assessments
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('kyc')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'kyc'
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>KYC Forms</span>
                  <span className="bg-teal-100 text-teal-800 text-xs font-bold px-2 py-1 rounded-full">
                    {submissions.filter(s => s.type === 'kyc').length}
                  </span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('risk')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'risk'
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Risk Assessments</span>
                  <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full">
                    {submissions.filter(s => s.type === 'risk').length}
                  </span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('cra')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'cra'
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>CRA Reports</span>
                  <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2 py-1 rounded-full">
                    {submissions.filter(s => s.type === 'cra').length}
                  </span>
                </div>
              </button>
            </nav>
          </div>
        </div>
        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by client name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="all">All Types</option>
                {activeTab === 'kyc' && <option value="kyc">KYC Forms</option>}
                {activeTab === 'risk' && <option value="risk">Risk Assessments</option>}
              </select>
            </div>
          </div>
        </div>

        {/* Submissions List */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {filteredSubmissions.length === 0 ? (
            <div className="p-16 text-center">
              <div className="p-6 bg-gray-100 rounded-full w-fit mx-auto mb-6">
                <FileText className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
                No {activeTab === 'kyc' ? 'KYC forms' : activeTab === 'risk' ? 'risk assessments' : 'CRA reports'} found
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {searchTerm || filterType !== 'all' 
                  ? `No ${activeTab === 'kyc' ? 'KYC forms' : activeTab === 'risk' ? 'risk assessments' : 'CRA reports'} match your search criteria.` 
                  : `Start by completing ${activeTab === 'kyc' ? 'KYC forms' : activeTab === 'risk' ? 'risk assessments' : 'CRA reports'}.`}
              </p>
              <Link 
                to={activeTab === 'kyc' ? '/kyc' : activeTab === 'risk' ? '/risk-assessment' : '/cra-report'} 
                className="inline-flex items-center px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium"
              >
                Create First {activeTab === 'kyc' ? 'KYC Form' : activeTab === 'risk' ? 'Risk Assessment' : 'CRA Report'}
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Files
                    </th>
                    {(activeTab === 'risk' || activeTab === 'cra') && (
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Risk Score
                      </th>
                    )}
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Submitted At
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredSubmissions.map((submission) => (
                    <tr key={submission.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="p-3 bg-gray-100 rounded-lg mr-4">
                            {submission.clientType === 'individual' ? (
                              <User className="h-5 w-5 text-gray-600" />
                            ) : (
                              <Building className="h-5 w-5 text-gray-600" />
                            )}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-gray-800">
                              {submission.clientName}
                            </div>
                            <div className="text-xs text-gray-500">
                              ID: {submission.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          submission.type === 'kyc' ? 'bg-teal-100 text-teal-800' :
                          submission.type === 'risk' ? 'bg-red-100 text-red-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {submission.type.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800 font-medium">
                        {submission.category}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <Paperclip className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {getFileCount(submission.data)} files
                          </span>
                        </div>
                      </td>
                      {(activeTab === 'risk' || activeTab === 'cra') && (
                        <td className="px-6 py-4 whitespace-nowrap">
                          {submission.riskScore != null ? (
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getRiskBadgeColor(submission.riskScore)}`}>
                              {submission.riskScore.toFixed(1)} - {getRiskLabel(submission.riskScore)}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-500">N/A</span>
                          )}
                        </td>
                      )}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                          {new Date(submission.submittedAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => viewSubmissionDetails(submission)}
                            className="text-teal-600 hover:text-teal-700 p-2 rounded-lg hover:bg-teal-50 transition-colors"
                            title="View Details"
                          >
                            <Eye className="h-5 w-5" />
                          </button>
                          <button 
                            onClick={() => handleEditSubmission(submission)}
                            className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-colors"
                            title="Edit Details"
                          >
                            <Edit className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Statistics */}
        {submissions.length > 0 && (
          <div className="mt-8">
            {activeTab === 'kyc' ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-teal-600 mb-2">
                    {submissions.filter(s => s.type === 'kyc').length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Total KYC Forms</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {submissions.filter(s => s.type === 'kyc' && s.clientType === 'individual').length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Individual</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {submissions.filter(s => s.type === 'kyc' && s.clientType === 'corporate').length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Corporate</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {submissions.filter(s => s.type === 'kyc' && s.category === 'Precious Metals & Stones').length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">PMS Sector</div>
                </div>
              </div>
            ) : activeTab === 'risk' ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {submissions.filter(s => s.type === 'risk').length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Total Risk Assessments</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {submissions.filter(s => s.type === 'risk' && s.riskScore != null && s.riskScore <= 2.5).length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Low Risk</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    {submissions.filter(s => s.type === 'risk' && s.riskScore != null && s.riskScore > 2.5 && s.riskScore <= 3.5).length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Medium Risk</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {submissions.filter(s => s.type === 'risk' && s.riskScore != null && s.riskScore > 3.5).length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">High Risk</div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {submissions.filter(s => s.type === 'cra').length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Total CRA Reports</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {submissions.filter(s => s.type === 'cra' && s.riskScore != null && s.riskScore <= 2.5).length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Low Risk</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    {submissions.filter(s => s.type === 'cra' && s.riskScore != null && s.riskScore > 2.5 && s.riskScore <= 3.5).length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Medium Risk</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {submissions.filter(s => s.type === 'cra' && s.riskScore != null && s.riskScore > 3.5).length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">High Risk</div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Form Viewer Modal */}
      {selectedSubmission && (
        <>
          {selectedSubmission.type === 'cra' ? (
            <CRAReportViewer 
              submission={selectedSubmission} 
              onClose={closeModal} 
            />
          ) : (
            <FormViewer 
              submission={selectedSubmission} 
              onClose={closeModal} 
            />
          )}
        </>
      )}

      {/* Edit Submission Modal */}
      {editingSubmission && (
        <EditSubmissionModal
          submission={editingSubmission}
          onSave={handleSaveEdit}
          onCancel={handleCancelEdit}
        />
      )}
    </div>
  );
};

export default CustomerManagement;