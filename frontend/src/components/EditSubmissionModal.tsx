import React, { useState } from 'react';
import { X, Save, User, Building } from 'lucide-react';
import { FormSubmission } from '../context/FormContext';

interface EditSubmissionModalProps {
  submission: FormSubmission;
  onSave: (updatedData: any) => void;
  onCancel: () => void;
}

const EditSubmissionModal: React.FC<EditSubmissionModalProps> = ({ 
  submission, 
  onSave, 
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    clientName: submission.clientName,
    ...submission.data
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave({
      clientName: formData.clientName,
      data: formData
    });
  };

  const renderEditableFields = () => {
    const commonFields = [
      { key: 'clientName', label: 'Client Name', type: 'text' },
    ];

    // Add specific fields based on form type and client type
    let specificFields: any[] = [];

    if (submission.type === 'kyc') {
      if (submission.clientType === 'individual') {
        specificFields = [
          { key: 'fullName', label: 'Full Name', type: 'text' },
          { key: 'passportNumber', label: 'Passport Number', type: 'text' },
          { key: 'phoneNumber', label: 'Phone Number', type: 'text' },
          { key: 'email', label: 'Email', type: 'email' },
          { key: 'occupation', label: 'Occupation', type: 'text' },
          { key: 'nationality', label: 'Nationality', type: 'text' },
        ];
      } else {
        specificFields = [
          { key: 'entityName', label: 'Entity Name', type: 'text' },
          { key: 'companyName', label: 'Company Name', type: 'text' },
          { key: 'tradeLicenseNumber', label: 'Trade License Number', type: 'text' },
          { key: 'companyPhone', label: 'Company Phone', type: 'text' },
          { key: 'companyEmail', label: 'Company Email', type: 'email' },
          { key: 'businessSector', label: 'Business Sector', type: 'text' },
        ];
      }
    } else if (submission.type === 'risk') {
      specificFields = [
        { key: 'customerName', label: 'Customer Name', type: 'text' },
        { key: 'nationality', label: 'Nationality', type: 'text' },
        { key: 'occupation', label: 'Occupation', type: 'text' },
        { key: 'sourceOfFunds', label: 'Source of Funds', type: 'text' },
      ];
    }

    const allFields = [...commonFields, ...specificFields];

    return allFields.map(field => {
      const value = field.key === 'clientName' ? formData.clientName : formData[field.key];
      
      if (value === undefined || value === null) return null;

      return (
        <div key={field.key} className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {field.label}
          </label>
          <input
            type={field.type}
            value={typeof value === 'object' ? JSON.stringify(value) : value}
            onChange={(e) => handleInputChange(field.key, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        </div>
      );
    }).filter(Boolean);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              {submission.clientType === 'individual' ? (
                <User className="h-6 w-6 text-blue-600" />
              ) : (
                <Building className="h-6 w-6 text-blue-600" />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Edit {submission.type.toUpperCase()} Details
              </h3>
              <p className="text-gray-600 text-sm">
                {submission.category} - {submission.clientType === 'individual' ? 'Individual' : 'Corporate'}
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Only basic information can be edited. Document uploads and complex data structures cannot be modified through this interface.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderEditableFields()}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex items-center justify-end space-x-4 bg-gray-50">
          <button
            onClick={onCancel}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditSubmissionModal;