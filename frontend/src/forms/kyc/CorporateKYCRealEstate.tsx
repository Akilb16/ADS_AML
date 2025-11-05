import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../../components/FormLayout';
import FormSection from '../../components/FormSection';
import FormField from '../../components/FormField';
import FileUpload from '../../components/FileUpload';
import { countries, uaeEmirates, companyTypes, businessSectors, sourceOfFunds, paymentMethods } from '../../data/countries';
import { useFormContext } from '../../context/FormContext';
import { submissionLock } from '../../utils/submissionLock';
import { Plus, Minus } from 'lucide-react';

const CorporateKYCRealEstate = () => {
  const navigate = useNavigate();
  const { addSubmission } = useFormContext();
  const [currentSection, setCurrentSection] = useState(1);
  const [submissionState, setSubmissionState] = useState({
    isSubmitting: false,
    hasSubmitted: false,
    submissionId: null as string | null,
    submissionBlocked: false
  });
  const [formData, setFormData] = useState({
    // Section 1 - Entity Identification
    entityName: '',
    tradeLicenseNumber: '',
    licenseExpiry: { day: '', month: '', year: '' },
    companyType: '',
    tradeLicenseCopy: null,
    
    // Section 2 - Contact Details
    registeredAddress: '',
    countryOfIncorporation: '',
    emirate: '',
    companyPhone: '',
    companyEmail: '',
    
    // Section 3 - Business Sector
    businessSector: '',
    
    // Section 4 - Ownership Details
    ubos: [{ name: '', nationality: '', passportNo: '', ownershipPercent: '', documents: null }],
    
    // Section 5 - Company Details
    moaAoa: null,
    
    // Section 6 - Property Details
    propertyType: '',
    propertyLocation: '',
    propertyValue: '',
    currency: 'AED',
    dateOfPurchase: { day: '', month: '', year: '' },
    
    // Section 7 - Payment Method
    modeOfPayment: '',
    paymentBreakdown: {
      bankTransfer: '',
      cash: '',
      cheque: '',
      creditCard: '',
      other: ''
    },
    paymentProof: null,
    
    // Section 8 - Intermediary Usage
    usedIntermediary: '',
    intermediaries: [{ name: '', relationship: '', licenseNumber: '', agreement: null }],
    
    // Section 9 - Transaction Frequency
    frequency: '',
    expectedAnnualVolume: '',
    
    // Section 10 - Directors & Managers
    directors: [{ name: '', nationality: '', idPassportNo: '', documents: null }],
    
    // Section 11 - Source of Funds
    sourceOfFunds: '',
    financialStatements: null,
    
    // Section 12 - PEP Declaration
    anyPEPs: '',
    pepDetails: { position: '', country: '', duration: '' },
    sourceOfWealth: null,
    
    // Section 13 - Tax & Residency
    countryOfTaxResidency: '',
    taxId: '',
    
    // Section 14 - Additional Documents
    additionalDocuments: null,
    
    // Section 15 - Final Confirmation
    signature: null,
    termsAccepted: false
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addUBO = () => {
    setFormData(prev => ({
      ...prev,
      ubos: [...prev.ubos, { name: '', nationality: '', passportNo: '', ownershipPercent: '', documents: null }]
    }));
  };

  const removeUBO = (index: number) => {
    setFormData(prev => ({
      ...prev,
      ubos: prev.ubos.filter((_, i) => i !== index)
    }));
  };

  const updateUBO = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      ubos: prev.ubos.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addDirector = () => {
    setFormData(prev => ({
      ...prev,
      directors: [...prev.directors, { name: '', nationality: '', idPassportNo: '', documents: null }]
    }));
  };

  const removeDirector = (index: number) => {
    setFormData(prev => ({
      ...prev,
      directors: prev.directors.filter((_, i) => i !== index)
    }));
  };

  const updateDirector = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      directors: prev.directors.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addIntermediary = () => {
    setFormData(prev => ({
      ...prev,
      intermediaries: [...prev.intermediaries, { name: '', relationship: '', licenseNumber: '', agreement: null }]
    }));
  };

  const removeIntermediary = (index: number) => {
    setFormData(prev => ({
      ...prev,
      intermediaries: prev.intermediaries.filter((_, i) => i !== index)
    }));
  };

  const updateIntermediary = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      intermediaries: prev.intermediaries.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleSubmit = async () => {
    if (submissionState.hasSubmitted || submissionState.isSubmitting || submissionState.submissionBlocked) {
      console.log('🚫 SUBMISSION BLOCKED - Already submitted or in progress');
      return;
    }

    if (!formData.entityName.trim()) {
      alert('Please enter entity name');
      return;
    }

    if (!formData.termsAccepted) {
      alert('Please accept the terms and conditions');
      return;
    }

    if (!formData.signature) {
      alert('Please upload your digital signature');
      return;
    }

    const submissionKey = `kyc-corporate-realestate-${formData.entityName || 'unknown'}-${Date.now()}`;
    
    console.log('🎯 ATTEMPTING SUBMISSION:', submissionKey);
    
    if (submissionLock.isLocked(submissionKey)) {
      console.log('🚫 SUBMISSION BLOCKED - Lock exists for:', submissionKey);
      return;
    }

    const timestamp = Date.now();
    const guardKey = `corporate-realestate-${formData.entityName}-${timestamp}`;
    
    console.log('🔒 FINAL SUBMISSION CHECK:', guardKey);
    console.log('✅ ALL CHECKS PASSED - PROCEEDING WITH SUBMISSION');
    
    setSubmissionState(prev => ({ 
      ...prev, 
      isSubmitting: true,
      hasSubmitted: true,
      submissionBlocked: true
    }));
    
    try {
      const submissionData = {
        type: 'kyc' as const,
        clientType: 'corporate' as const,
        category: 'Real Estate',
        clientName: formData.entityName,
        data: formData
      };
      
      console.log('📤 Calling addSubmission');
      const result = await addSubmission(submissionData);
      
      setSubmissionState(prev => ({ 
        ...prev, 
        hasSubmitted: true,
        submissionId: result.id
      }));
      
      console.log('🎉 Submission successful - navigating');
      navigate('/customer-management');
    } catch (error) {
      console.error('❌ Submission failed:', error);
      alert('Failed to submit form. Please try again.');
      setSubmissionState(prev => ({ 
        ...prev, 
        isSubmitting: false,
        hasSubmitted: false,
        submissionBlocked: false
      }));
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <FormSection 
            title="Section 1 - Entity Identification" 
            description="Please provide your company's identification details"
          >
            <FormField label="Entity Name" required>
              <input
                type="text"
                value={formData.entityName}
                onChange={(e) => updateFormData('entityName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter entity name"
              />
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Trade License Number" required>
                <input
                  type="text"
                  value={formData.tradeLicenseNumber}
                  onChange={(e) => updateFormData('tradeLicenseNumber', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter trade license number (numbers only)"
                />
              </FormField>

              <FormField label="Type of Company" required>
                <select
                  value={formData.companyType}
                  onChange={(e) => updateFormData('companyType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Company Type</option>
                  {companyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField label="License Expiry Date" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.licenseExpiry.day}
                  onChange={(e) => updateFormData('licenseExpiry', { ...formData.licenseExpiry, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.licenseExpiry.month}
                  onChange={(e) => updateFormData('licenseExpiry', { ...formData.licenseExpiry, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.licenseExpiry.year}
                  onChange={(e) => updateFormData('licenseExpiry', { ...formData.licenseExpiry, year: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Year</option>
                  {Array.from({ length: 100 }, (_, i) => {
                    const year = new Date().getFullYear() + i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>

            <FileUpload 
              label="Upload Trade License Copy" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('tradeLicenseCopy', files[0])}
            />
          </FormSection>
        );

      case 2:
        return (
          <FormSection 
            title="Section 2 - Contact Details" 
            description="Please provide company contact information"
          >
            <FormField label="Registered Office Address" required>
              <textarea
                value={formData.registeredAddress}
                onChange={(e) => updateFormData('registeredAddress', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                rows={3}
                placeholder="Enter registered office address"
              />
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Country of Incorporation" required>
                <select
                  value={formData.countryOfIncorporation}
                  onChange={(e) => updateFormData('countryOfIncorporation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Emirate" required>
                <select
                  value={formData.emirate}
                  onChange={(e) => updateFormData('emirate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Emirate</option>
                  {uaeEmirates.map(emirate => (
                    <option key={emirate} value={emirate}>{emirate}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Company Phone Number" required>
                <input
                  type="tel"
                  value={formData.companyPhone}
                  onChange={(e) => updateFormData('companyPhone', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter phone number (numbers only)"
                />
              </FormField>

              <FormField label="Company Email" required>
                <input
                  type="email"
                  value={formData.companyEmail}
                  onChange={(e) => updateFormData('companyEmail', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter company email"
                />
              </FormField>
            </div>
          </FormSection>
        );

      case 3:
        return (
          <FormSection 
            title="Section 3 - Business Sector" 
            description="Please provide business sector information"
          >
            <FormField label="Business Sector" required>
              <select
                value={formData.businessSector}
                onChange={(e) => updateFormData('businessSector', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Business Sector</option>
                {businessSectors.map(sector => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>
            </FormField>
          </FormSection>
        );

      case 4:
        return (
          <FormSection 
            title="Section 4 - Ownership Details" 
            description="Please provide Ultimate Beneficial Owner details"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Ultimate Beneficial Owners (UBO)</h4>
                <button
                  type="button"
                  onClick={addUBO}
                  className="flex items-center px-3 py-2 text-sm bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add UBO
                </button>
              </div>

              {formData.ubos.map((ubo, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 relative">
                  {formData.ubos.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeUBO(index)}
                      className="absolute top-4 right-4 p-1 text-red-600 hover:text-red-800"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField label={`UBO ${index + 1} - Full Name`} required>
                      <input
                        type="text"
                        value={ubo.name}
                        onChange={(e) => updateUBO(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter full name"
                      />
                    </FormField>

                    <FormField label="Nationality" required>
                      <select
                        value={ubo.nationality}
                        onChange={(e) => updateUBO(index, 'nationality', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      >
                        <option value="">Select Nationality</option>
                        {countries.map(country => (
                          <option key={country.code} value={country.code}>{country.name}</option>
                        ))}
                      </select>
                    </FormField>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField label="Passport/ID Number" required>
                      <input
                        type="text"
                        value={ubo.passportNo}
                        onChange={(e) => updateUBO(index, 'passportNo', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter passport or ID number"
                      />
                    </FormField>

                    <FormField label="Ownership Percentage" required>
                      <input
                        type="number"
                        value={ubo.ownershipPercent}
                        onChange={(e) => updateUBO(index, 'ownershipPercent', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter ownership percentage"
                        min="0"
                        max="100"
                      />
                    </FormField>
                  </div>

                  <FileUpload 
                    label="Upload UBO Documents (Passport/ID Copy)" 
                    accept="image/*,.pdf"
                    required
                    onChange={(files) => updateUBO(index, 'documents', files[0])}
                  />
                </div>
              ))}
            </div>
          </FormSection>
        );

      case 5:
        return (
          <FormSection 
            title="Section 5 - Company Details" 
            description="Please provide additional company information"
          >
            <FileUpload 
              label="Upload Memorandum & Articles of Association" 
              accept=".pdf"
              required
              onChange={(files) => updateFormData('moaAoa', files[0])}
            />
          </FormSection>
        );

      case 6:
        return (
          <FormSection 
            title="Section 6 - Property Details" 
            description="Please provide details about the property transaction"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Property Type" required>
                <select
                  value={formData.propertyType}
                  onChange={(e) => updateFormData('propertyType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Property Type</option>
                  <option value="office_building">Office Building</option>
                  <option value="retail_space">Retail Space</option>
                  <option value="warehouse">Warehouse</option>
                  <option value="industrial">Industrial Property</option>
                  <option value="residential_building">Residential Building</option>
                  <option value="mixed_use">Mixed Use Development</option>
                  <option value="land">Land/Plot</option>
                  <option value="hotel">Hotel</option>
                  <option value="other">Other</option>
                </select>
              </FormField>

              <FormField label="Property Location" required>
                <input
                  type="text"
                  value={formData.propertyLocation}
                  onChange={(e) => updateFormData('propertyLocation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter property location"
                />
              </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Property Value" required>
                <input
                  type="number"
                  value={formData.propertyValue}
                  onChange={(e) => updateFormData('propertyValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter property value"
                  min="0"
                />
              </FormField>

              <FormField label="Currency" required>
                <select
                  value={formData.currency}
                  onChange={(e) => updateFormData('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="AED">AED</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </FormField>
            </div>

            <FormField label="Date of Purchase" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.dateOfPurchase.day}
                  onChange={(e) => updateFormData('dateOfPurchase', { ...formData.dateOfPurchase, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfPurchase.month}
                  onChange={(e) => updateFormData('dateOfPurchase', { ...formData.dateOfPurchase, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfPurchase.year}
                  onChange={(e) => updateFormData('dateOfPurchase', { ...formData.dateOfPurchase, year: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Year</option>
                  {Array.from({ length: 50 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>
          </FormSection>
        );

      case 7:
        return (
          <FormSection 
            title="Section 7 - Payment Method" 
            description="Please provide payment details"
          >
            <FormField label="Mode of Payment" required>
              <select
                value={formData.modeOfPayment}
                onChange={(e) => updateFormData('modeOfPayment', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Payment Mode</option>
                {paymentMethods.map(method => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
            </FormField>

            {formData.modeOfPayment === 'Mixed Payment Methods' && (
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">Payment Breakdown</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label="Bank Transfer Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.bankTransfer}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, bankTransfer: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter amount"
                      min="0"
                    />
                  </FormField>
                  <FormField label="Cash Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.cash}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, cash: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter amount"
                      min="0"
                    />
                  </FormField>
                  <FormField label="Cheque Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.cheque}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, cheque: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter amount"
                      min="0"
                    />
                  </FormField>
                  <FormField label="Credit Card Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.creditCard}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, creditCard: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter amount"
                      min="0"
                    />
                  </FormField>
                </div>
                <FormField label="Other Payment Method & Amount">
                  <input
                    type="text"
                    value={formData.paymentBreakdown.other}
                    onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, other: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="e.g., Mobile Payment: AED 5000"
                  />
                </FormField>
              </div>
            )}

            <FileUpload 
              label="Upload Payment Proof" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('paymentProof', files[0])}
            />
          </FormSection>
        );

      case 8:
        return (
          <FormSection 
            title="Section 8 - Intermediary Usage" 
            description="Please provide details about any intermediaries used"
          >
            <FormField label="Did you use any intermediary for this transaction?" required>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="usedIntermediary"
                    value="yes"
                    checked={formData.usedIntermediary === 'yes'}
                    onChange={(e) => updateFormData('usedIntermediary', e.target.value)}
                    className="mr-2"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="usedIntermediary"
                    value="no"
                    checked={formData.usedIntermediary === 'no'}
                    onChange={(e) => updateFormData('usedIntermediary', e.target.value)}
                    className="mr-2"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.usedIntermediary === 'yes' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">Intermediary Details</h4>
                  <button
                    type="button"
                    onClick={addIntermediary}
                    className="flex items-center px-3 py-2 text-sm bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Intermediary
                  </button>
                </div>

                {formData.intermediaries.map((intermediary, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 relative">
                    {formData.intermediaries.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeIntermediary(index)}
                        className="absolute top-4 right-4 p-1 text-red-600 hover:text-red-800"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField label={`Intermediary ${index + 1} - Name`} required>
                        <input
                          type="text"
                          value={intermediary.name}
                          onChange={(e) => updateIntermediary(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          placeholder="Enter intermediary name"
                        />
                      </FormField>

                      <FormField label="Relationship" required>
                        <input
                          type="text"
                          value={intermediary.relationship}
                          onChange={(e) => updateIntermediary(index, 'relationship', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          placeholder="e.g., Real Estate Agent, Broker"
                        />
                      </FormField>
                    </div>

                    <FormField label="License Number" required>
                      <input
                        type="text"
                        value={intermediary.licenseNumber}
                        onChange={(e) => updateIntermediary(index, 'licenseNumber', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter license number"
                      />
                    </FormField>

                    <FileUpload 
                      label="Upload Agreement/Contract" 
                      accept=".pdf"
                      required
                      onChange={(files) => updateIntermediary(index, 'agreement', files[0])}
                    />
                  </div>
                ))}
              </div>
            )}
          </FormSection>
        );

      case 9:
        return (
          <FormSection 
            title="Section 9 - Transaction Frequency" 
            description="Please provide information about transaction frequency"
          >
            <FormField label="How frequently do you engage in real estate transactions?" required>
              <select
                value={formData.frequency}
                onChange={(e) => updateFormData('frequency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Frequency</option>
                <option value="first_time">First Time</option>
                <option value="occasionally">Occasionally (1-2 times per year)</option>
                <option value="regularly">Regularly (3-5 times per year)</option>
                <option value="frequently">Frequently (More than 5 times per year)</option>
              </select>
            </FormField>

            <FormField label="Expected Annual Volume (AED)" required>
              <input
                type="number"
                value={formData.expectedAnnualVolume}
                onChange={(e) => updateFormData('expectedAnnualVolume', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter expected annual volume"
                min="0"
              />
            </FormField>
          </FormSection>
        );

      case 10:
        return (
          <FormSection 
            title="Section 10 - Directors & Managers" 
            description="Please provide details of directors and managers"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Directors & Managers</h4>
                <button
                  type="button"
                  onClick={addDirector}
                  className="flex items-center px-3 py-2 text-sm bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Director/Manager
                </button>
              </div>

              {formData.directors.map((director, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6 relative">
                  {formData.directors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeDirector(index)}
                      className="absolute top-4 right-4 p-1 text-red-600 hover:text-red-800"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField label={`Director/Manager ${index + 1} - Full Name`} required>
                      <input
                        type="text"
                        value={director.name}
                        onChange={(e) => updateDirector(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter full name"
                      />
                    </FormField>

                    <FormField label="Nationality" required>
                      <select
                        value={director.nationality}
                        onChange={(e) => updateDirector(index, 'nationality', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      >
                        <option value="">Select Nationality</option>
                        {countries.map(country => (
                          <option key={country.code} value={country.code}>{country.name}</option>
                        ))}
                      </select>
                    </FormField>
                  </div>

                  <FormField label="ID/Passport Number" required>
                    <input
                      type="text"
                      value={director.idPassportNo}
                      onChange={(e) => updateDirector(index, 'idPassportNo', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter ID or passport number"
                    />
                  </FormField>

                  <FileUpload 
                    label="Upload ID/Passport Copy" 
                    accept="image/*,.pdf"
                    required
                    onChange={(files) => updateDirector(index, 'documents', files[0])}
                  />
                </div>
              ))}
            </div>
          </FormSection>
        );

      case 11:
        return (
          <FormSection 
            title="Section 11 - Source of Funds" 
            description="Please provide information about the source of funds"
          >
            <FormField label="Source of Funds" required>
              <select
                value={formData.sourceOfFunds}
                onChange={(e) => updateFormData('sourceOfFunds', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Source</option>
                {sourceOfFunds.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </FormField>

            <FileUpload 
              label="Upload Financial Statements/Bank Statements" 
              accept=".pdf"
              required
              onChange={(files) => updateFormData('financialStatements', files[0])}
            />
          </FormSection>
        );

      case 12:
        return (
          <FormSection 
            title="Section 12 - PEP Declaration" 
            description="Politically Exposed Person declaration"
          >
            <FormField label="Are any of the UBOs, directors, or managers Politically Exposed Persons (PEPs)?" required>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="anyPEPs"
                    value="yes"
                    checked={formData.anyPEPs === 'yes'}
                    onChange={(e) => updateFormData('anyPEPs', e.target.value)}
                    className="mr-2"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="anyPEPs"
                    value="no"
                    checked={formData.anyPEPs === 'no'}
                    onChange={(e) => updateFormData('anyPEPs', e.target.value)}
                    className="mr-2"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.anyPEPs === 'yes' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField label="Position Held" required>
                    <input
                      type="text"
                      value={formData.pepDetails.position}
                      onChange={(e) => updateFormData('pepDetails', { ...formData.pepDetails, position: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter position held"
                    />
                  </FormField>

                  <FormField label="Country" required>
                    <select
                      value={formData.pepDetails.country}
                      onChange={(e) => updateFormData('pepDetails', { ...formData.pepDetails, country: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    >
                      <option value="">Select Country</option>
                      {countries.map(country => (
                        <option key={country.code} value={country.code}>{country.name}</option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <FormField label="Duration of Position" required>
                  <input
                    type="text"
                    value={formData.pepDetails.duration}
                    onChange={(e) => updateFormData('pepDetails', { ...formData.pepDetails, duration: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="e.g., 2018-2022"
                  />
                </FormField>

                <FileUpload 
                  label="Upload Source of Wealth Documentation" 
                  accept=".pdf"
                  required
                  onChange={(files) => updateFormData('sourceOfWealth', files[0])}
                />
              </div>
            )}
          </FormSection>
        );

      case 13:
        return (
          <FormSection 
            title="Section 13 - Tax & Residency" 
            description="Please provide tax and residency information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Country of Tax Residency" required>
                <select
                  value={formData.countryOfTaxResidency}
                  onChange={(e) => updateFormData('countryOfTaxResidency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Tax Identification Number" required>
                <input
                  type="text"
                  value={formData.taxId}
                  onChange={(e) => updateFormData('taxId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter tax ID"
                />
              </FormField>
            </div>
          </FormSection>
        );

      case 14:
        return (
          <FormSection 
            title="Section 14 - Additional Documents" 
            description="Please upload any additional supporting documents"
          >
            <FileUpload 
              label="Upload Additional Documents (Optional)" 
              accept="image/*,.pdf"
              multiple
              onChange={(files) => updateFormData('additionalDocuments', files)}
            />
          </FormSection>
        );

      case 15:
        return (
          <FormSection 
            title="Section 15 - Final Confirmation" 
            description="Please review and confirm your submission"
          >
            <div className="space-y-6">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  Please review all the information you have provided before submitting. 
                  Once submitted, you will not be able to modify this form.
                </p>
              </div>

              <FileUpload 
                label="Digital Signature (Upload signed document or signature image)" 
                accept="image/*,.pdf"
                required
                onChange={(files) => updateFormData('signature', files[0])}
              />

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.termsAccepted}
                  onChange={(e) => updateFormData('termsAccepted', e.target.checked)}
                  className="mt-1 mr-3"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  I hereby confirm that all information provided is true and accurate to the best of my knowledge. 
                  I understand that providing false information may result in legal consequences and agree to the 
                  terms and conditions of this KYC process.
                </label>
              </div>
            </div>
          </FormSection>
        );

      default:
        return null;
    }
  };

  const handleNext = () => {
    if (currentSection === 15) {
      handleSubmit();
    } else {
      setCurrentSection(prev => Math.min(prev + 1, 15));
    }
  };

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(prev - 1, 1));
  };

  const canProceed = () => {
    if (currentSection === 15) {
      return formData.termsAccepted && 
             formData.entityName.trim() !== '' && 
             formData.signature &&
             !submissionState.isSubmitting && 
             !submissionState.hasSubmitted &&
             !submissionState.submissionBlocked;
    }
    return true;
  };

  return (
    <FormLayout
      title="Corporate KYC Form - Real Estate"
      subtitle="Complete all sections to submit your KYC application"
      backTo="/kyc"
      currentSection={currentSection}
      totalSections={15}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canProceed={canProceed()}
      isSubmitting={submissionState.isSubmitting}
    >
      {renderSection()}
    </FormLayout>
  );
};

export default CorporateKYCRealEstate;