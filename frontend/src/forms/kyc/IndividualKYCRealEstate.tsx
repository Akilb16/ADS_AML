import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../../components/FormLayout';
import FormSection from '../../components/FormSection';
import FormField from '../../components/FormField';
import FileUpload from '../../components/FileUpload';
import { countries, uaeEmirates, countryCodes, occupations, sourceOfFunds, sourceOfIncome } from '../../data/countries';
import { useFormContext } from '../../context/FormContext';
import { submissionLock } from '../../utils/submissionLock';

const IndividualKYCRealEstate = () => {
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
    // Section 1 - Personal Information
    fullName: '',
    dateOfBirth: { day: '', month: '', year: '' },
    nationality: '',
    passportNumber: '',
    emiratesId: '',
    passportCopy: null,
    emiratesIdCopy: null,
    
    // Section 2 - Contact Details
    residentialAddress: '',
    countryOfResidence: '',
    emirate: '',
    phoneCountryCode: '+971',
    phoneNumber: '',
    email: '',
    
    // Section 3 - Employment Details
    occupation: '',
    employerName: '',
    employerAddress: '',
    sourceOfIncome: '',
    monthlyIncome: '',
    
    // Section 4 - Property Details
    propertyType: '',
    propertyLocation: '',
    propertyValue: '',
    currency: 'AED',
    dateOfPurchase: { day: '', month: '', year: '' },
    
    // Section 5 - Payment Method
    modeOfPayment: '',
    paymentProof: null,
    
    // Section 6 - Transaction Frequency
    frequency: '',
    expectedAnnualVolume: '',
    
    // Section 7 - Source of Funds
    sourceOfFunds: '',
    bankStatements: null,
    
    // Section 8 - PEP Declaration
    isPEP: '',
    pepDetails: { position: '', country: '', duration: '' },
    sourceOfWealth: null,
    
    // Section 9 - Tax & Residency
    countryOfTaxResidency: '',
    taxId: '',
    
    // Section 10 - Beneficial Owner
    isBeneficialOwner: '',
    beneficialOwnerDetails: { name: '', relationship: '', documents: null },
    
    // Section 11 - Intermediary Usage
    usedIntermediary: '',
    intermediaryDetails: { name: '', relationship: '', licenseNumber: '', agreement: null },
    
    // Section 12 - Additional Documents
    additionalDocuments: null,
    
    // Section 13 - Final Confirmation
    signature: null,
    termsAccepted: false
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (submissionState.hasSubmitted || submissionState.isSubmitting || submissionState.submissionBlocked) {
      console.log('🚫 SUBMISSION BLOCKED - Already submitted or in progress');
      return;
    }

    if (!formData.fullName.trim()) {
      alert('Please enter your full name');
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

    const submissionKey = `kyc-individual-realestate-${formData.fullName || 'unknown'}-${Date.now()}`;
    
    console.log('🎯 ATTEMPTING SUBMISSION:', submissionKey);
    
    if (submissionLock.isLocked(submissionKey)) {
      console.log('🚫 SUBMISSION BLOCKED - Lock exists for:', submissionKey);
      return;
    }

    const timestamp = Date.now();
    const guardKey = `individual-realestate-${formData.fullName}-${timestamp}`;
    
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
        clientType: 'individual' as const,
        category: 'Real Estate',
        clientName: formData.fullName,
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
            title="Section 1 - Personal Information" 
            description="Please provide your personal identification details"
          >
            <FormField label="Full Name (as per passport)" required>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => updateFormData('fullName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter your full name"
              />
            </FormField>

            <FormField label="Date of Birth" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.dateOfBirth.day}
                  onChange={(e) => updateFormData('dateOfBirth', { ...formData.dateOfBirth, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfBirth.month}
                  onChange={(e) => updateFormData('dateOfBirth', { ...formData.dateOfBirth, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfBirth.year}
                  onChange={(e) => updateFormData('dateOfBirth', { ...formData.dateOfBirth, year: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Year</option>
                  {Array.from({ length: 100 }, (_, i) => {
                    const year = new Date().getFullYear() - 18 - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Nationality" required>
                <select
                  value={formData.nationality}
                  onChange={(e) => updateFormData('nationality', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Nationality</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Passport Number" required>
                <input
                  type="text"
                  value={formData.passportNumber}
                  onChange={(e) => updateFormData('passportNumber', e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter passport number"
                />
              </FormField>
            </div>

            <FormField label="Emirates ID Number">
              <input
                type="text"
                value={formData.emiratesId}
                onChange={(e) => updateFormData('emiratesId', e.target.value.replace(/\D/g, ''))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter Emirates ID number (numbers only)"
              />
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FileUpload 
                label="Upload Passport Copy" 
                accept="image/*,.pdf"
                required
                onChange={(files) => updateFormData('passportCopy', files[0])}
              />

              <FileUpload 
                label="Upload Emirates ID Copy" 
                accept="image/*,.pdf"
                onChange={(files) => updateFormData('emiratesIdCopy', files[0])}
              />
            </div>
          </FormSection>
        );

      case 2:
        return (
          <FormSection 
            title="Section 2 - Contact Details" 
            description="Please provide your contact information"
          >
            <FormField label="Residential Address" required>
              <textarea
                value={formData.residentialAddress}
                onChange={(e) => updateFormData('residentialAddress', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                rows={3}
                placeholder="Enter your residential address"
              />
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Country of Residence" required>
                <select
                  value={formData.countryOfResidence}
                  onChange={(e) => updateFormData('countryOfResidence', e.target.value)}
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

            <FormField label="Phone Number" required>
              <div className="flex space-x-3">
                <select
                  value={formData.phoneCountryCode}
                  onChange={(e) => updateFormData('phoneCountryCode', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  {countryCodes.map(code => (
                    <option key={code.code} value={code.code}>{code.code} ({code.country})</option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => updateFormData('phoneNumber', e.target.value.replace(/\D/g, ''))}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter phone number (numbers only)"
                />
              </div>
            </FormField>

            <FormField label="Email Address" required>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter your email address"
              />
            </FormField>
          </FormSection>
        );

      case 3:
        return (
          <FormSection 
            title="Section 3 - Employment Details" 
            description="Please provide your employment and income information"
          >
            <FormField label="Occupation" required>
              <select
                value={formData.occupation}
                onChange={(e) => updateFormData('occupation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Occupation</option>
                {occupations.map(occupation => (
                  <option key={occupation} value={occupation}>{occupation}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Employer Name" required>
              <input
                type="text"
                value={formData.employerName}
                onChange={(e) => updateFormData('employerName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter employer name"
              />
            </FormField>

            <FormField label="Employer Address" required>
              <textarea
                value={formData.employerAddress}
                onChange={(e) => updateFormData('employerAddress', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                rows={3}
                placeholder="Enter employer address"
              />
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Source of Income" required>
                <select
                  value={formData.sourceOfIncome}
                  onChange={(e) => updateFormData('sourceOfIncome', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Source of Income</option>
                  {sourceOfIncome.map(source => (
                    <option key={source} value={source}>{source}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Monthly Income (AED)" required>
                <input
                  type="number"
                  value={formData.monthlyIncome}
                  onChange={(e) => updateFormData('monthlyIncome', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter monthly income"
                  min="0"
                />
              </FormField>
            </div>
          </FormSection>
        );

      case 4:
        return (
          <FormSection 
            title="Section 4 - Property Details" 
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
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="studio">Studio</option>
                  <option value="office">Office</option>
                  <option value="retail">Retail Space</option>
                  <option value="warehouse">Warehouse</option>
                  <option value="land">Land/Plot</option>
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

      case 5:
        return (
          <FormSection 
            title="Section 5 - Payment Method" 
            description="Please provide payment details"
          >
            <FormField label="Mode of Payment" required>
              <select
                value={formData.modeOfPayment}
                onChange={(e) => updateFormData('modeOfPayment', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Payment Mode</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="cash">Cash</option>
                <option value="cheque">Cheque</option>
                <option value="mortgage">Mortgage/Loan</option>
                <option value="mixed">Mixed Payment Methods</option>
              </select>
            </FormField>

            <FileUpload 
              label="Upload Payment Proof" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('paymentProof', files[0])}
            />
          </FormSection>
        );

      case 6:
        return (
          <FormSection 
            title="Section 6 - Transaction Frequency" 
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

      case 7:
        return (
          <FormSection 
            title="Section 7 - Source of Funds" 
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
              label="Upload Bank Statements/Financial Documents" 
              accept=".pdf"
              required
              onChange={(files) => updateFormData('bankStatements', files[0])}
            />
          </FormSection>
        );

      case 8:
        return (
          <FormSection 
            title="Section 8 - PEP Declaration" 
            description="Politically Exposed Person declaration"
          >
            <FormField label="Are you a Politically Exposed Person (PEP)?" required>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isPEP"
                    value="yes"
                    checked={formData.isPEP === 'yes'}
                    onChange={(e) => updateFormData('isPEP', e.target.value)}
                    className="mr-2"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isPEP"
                    value="no"
                    checked={formData.isPEP === 'no'}
                    onChange={(e) => updateFormData('isPEP', e.target.value)}
                    className="mr-2"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.isPEP === 'yes' && (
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

      case 9:
        return (
          <FormSection 
            title="Section 9 - Tax & Residency" 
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

      case 10:
        return (
          <FormSection 
            title="Section 10 - Beneficial Owner" 
            description="Please provide beneficial owner information"
          >
            <FormField label="Are you the beneficial owner of this transaction?" required>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isBeneficialOwner"
                    value="yes"
                    checked={formData.isBeneficialOwner === 'yes'}
                    onChange={(e) => updateFormData('isBeneficialOwner', e.target.value)}
                    className="mr-2"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isBeneficialOwner"
                    value="no"
                    checked={formData.isBeneficialOwner === 'no'}
                    onChange={(e) => updateFormData('isBeneficialOwner', e.target.value)}
                    className="mr-2"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.isBeneficialOwner === 'no' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField label="Beneficial Owner Name" required>
                    <input
                      type="text"
                      value={formData.beneficialOwnerDetails.name}
                      onChange={(e) => updateFormData('beneficialOwnerDetails', { ...formData.beneficialOwnerDetails, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter beneficial owner name"
                    />
                  </FormField>

                  <FormField label="Relationship" required>
                    <input
                      type="text"
                      value={formData.beneficialOwnerDetails.relationship}
                      onChange={(e) => updateFormData('beneficialOwnerDetails', { ...formData.beneficialOwnerDetails, relationship: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="e.g., Spouse, Parent, Child"
                    />
                  </FormField>
                </div>

                <FileUpload 
                  label="Upload Beneficial Owner Documents" 
                  accept="image/*,.pdf"
                  required
                  onChange={(files) => updateFormData('beneficialOwnerDetails', { ...formData.beneficialOwnerDetails, documents: files[0] })}
                />
              </div>
            )}
          </FormSection>
        );

      case 11:
        return (
          <FormSection 
            title="Section 11 - Intermediary Usage" 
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
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField label="Intermediary Name" required>
                    <input
                      type="text"
                      value={formData.intermediaryDetails.name}
                      onChange={(e) => updateFormData('intermediaryDetails', { ...formData.intermediaryDetails, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter intermediary name"
                    />
                  </FormField>

                  <FormField label="Relationship" required>
                    <input
                      type="text"
                      value={formData.intermediaryDetails.relationship}
                      onChange={(e) => updateFormData('intermediaryDetails', { ...formData.intermediaryDetails, relationship: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="e.g., Real Estate Agent, Broker"
                    />
                  </FormField>
                </div>

                <FormField label="License Number" required>
                  <input
                    type="text"
                    value={formData.intermediaryDetails.licenseNumber}
                    onChange={(e) => updateFormData('intermediaryDetails', { ...formData.intermediaryDetails, licenseNumber: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="Enter license number"
                  />
                </FormField>

                <FileUpload 
                  label="Upload Agreement/Contract" 
                  accept=".pdf"
                  required
                  onChange={(files) => updateFormData('intermediaryDetails', { ...formData.intermediaryDetails, agreement: files[0] })}
                />
              </div>
            )}
          </FormSection>
        );

      case 12:
        return (
          <FormSection 
            title="Section 12 - Additional Documents" 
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

      case 13:
        return (
          <FormSection 
            title="Section 13 - Final Confirmation" 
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
    if (currentSection === 13) {
      handleSubmit();
    } else {
      setCurrentSection(prev => Math.min(prev + 1, 13));
    }
  };

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(prev - 1, 1));
  };

  const canProceed = () => {
    if (currentSection === 13) {
      return formData.termsAccepted && 
             formData.fullName.trim() !== '' && 
             formData.signature &&
             !submissionState.isSubmitting && 
             !submissionState.hasSubmitted &&
             !submissionState.submissionBlocked;
    }
    return true;
  };

  return (
    <FormLayout
      title="Individual KYC Form - Real Estate"
      subtitle="Complete all sections to submit your KYC application"
      backTo="/kyc"
      currentSection={currentSection}
      totalSections={13}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canProceed={canProceed()}
      isSubmitting={submissionState.isSubmitting}
    >
      {renderSection()}
    </FormLayout>
  );
};

export default IndividualKYCRealEstate;