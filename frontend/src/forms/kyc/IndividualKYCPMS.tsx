import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submissionLock } from '../../utils/submissionLock';
import FormLayout from '../../components/FormLayout';
import FormSection from '../../components/FormSection';
import FormField from '../../components/FormField';
import FileUpload from '../../components/FileUpload';
import { countries, uaeEmirates, occupations, sourceOfFunds, countryCodes } from '../../data/countries';
import { useFormContext } from '../../context/FormContext';
import { Plus, Minus } from 'lucide-react';

const IndividualKYCPMS = () => {
  const navigate = useNavigate();
  const { addSubmission } = useFormContext();
  const [currentSection, setCurrentSection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submissionBlocked, setSubmissionBlocked] = useState(false);
  const [formData, setFormData] = useState({
    // Section 1 - Identification
    fullName: '',
    gender: '',
    dateOfBirth: { day: '', month: '', year: '' },
    nationality: '',
    passportNumber: '',
    passportExpiry: { day: '', month: '', year: '' },
    emiratesIdNumber: '',
    emiratesIdExpiry: { day: '', month: '', year: '' },
    passportCopy: null,
    emiratesIdCopy: null,
    
    // Section 2 - Contact Details
    residentialAddress: '',
    countryOfResidence: '',
    city: '',
    emirate: '',
    mobileNumber: '',
    emailAddress: '',
    proofOfAddress: null,
    
    // Section 3 - Employment Details
    businessProfession: '',
    employerName: '',
    employerAddress: '',
    employmentCertificate: null,
    
    // Section 4 - Purchase/Transaction Details
    itemPurchased: '',
    valueOfItem: '',
    currency: 'AED',
    dateOfPurchase: { day: '', month: '', year: '' },
    locationOfPurchase: '',
    
    // Section 5 - Payment Method
    modeOfPayment: '',
    paymentBreakdown: { cash: '', bank: '', other: '' },
    paymentProof: null,
    
    // Section 6 - Intermediary Usage
    usedIntermediary: '',
    intermediaries: [{ name: '', relationship: '', licenseNumber: '', agreement: null }],
    
    // Section 7 - Beneficial Ownership
    isUltimateOwner: '',
    beneficialOwners: [{ name: '', nationality: '', passportNo: '', documents: null }],
    
    // Section 8 - Transaction Frequency
    frequencyOfPurchases: '',
    transactionVolume: '',
    
    // Section 9 - Source of Funds
    primarySource: '',
    supportingDocuments: null,
    
    // Section 10 - PEP Declaration
    isPEP: '',
    pepDetails: { position: '', country: '', duration: '' },
    sourceOfWealth: null,
    
    // Section 11 - Tax & Residency
    countryOfTaxResidency: '',
    taxIdentificationNumber: '',
    
    // Section 12 - Uploads
    otherSupportingDocuments: null,
    
    // Section 13 - Final Confirmation
    signature: null,
    termsAccepted: false
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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

  const addBeneficialOwner = () => {
    setFormData(prev => ({
      ...prev,
      beneficialOwners: [...prev.beneficialOwners, { name: '', nationality: '', passportNo: '', documents: null }]
    }));
  };

  const removeBeneficialOwner = (index: number) => {
    setFormData(prev => ({
      ...prev,
      beneficialOwners: prev.beneficialOwners.filter((_, i) => i !== index)
    }));
  };

  const updateBeneficialOwner = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      beneficialOwners: prev.beneficialOwners.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleSubmit = async () => {
    // NUCLEAR GUARD: Multiple checks
    if (isSubmitting || hasSubmitted || submissionBlocked) {
      console.log('🚫 SUBMISSION BLOCKED BY STATE:', { isSubmitting, hasSubmitted, submissionBlocked });
      return;
    }

    // Set all blocking states immediately
    setIsSubmitting(true);
    setHasSubmitted(true);
    setSubmissionBlocked(true);

    try {
      
      const submissionData = {
        type: 'kyc',
        clientType: 'individual',
        category: 'Precious Metals & Stones',
        clientName: formData.fullName,
        data: formData
      };
      
      console.log('Submitting KYC form:', submissionData);
      
      await addSubmission(submissionData);
      
      console.log('🎉 Submission successful, navigating to customer management');
      navigate('/customer-management');
      
    } catch (error) {
      console.error('❌ Submission failed:', error);
      
      // Only reset on actual error - allow retry
      setIsSubmitting(false);
      setHasSubmitted(false);
      setSubmissionBlocked(false);
      
      alert(`Submission failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <FormSection 
            title="Section 1 - Identification" 
            description="Please provide your personal identification details"
          >
            <FormField label="Full Name" required>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => updateFormData('fullName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter your full name"
              />
            </FormField>

            <FormField label="Gender" required>
              <select
                value={formData.gender}
                onChange={(e) => updateFormData('gender', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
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
                  {Array.from({ length: 125 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>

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

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Passport Number" required>
                <input
                  type="text"
                  value={formData.passportNumber}
                  onChange={(e) => updateFormData('passportNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter passport number"
                />
              </FormField>

              <FormField label="Emirates ID Number" required>
                <input
                  type="text"
                  value={formData.emiratesIdNumber}
                  onChange={(e) => updateFormData('emiratesIdNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter Emirates ID number"
                />
              </FormField>
            </div>

            <FormField label="Passport Expiry Date" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.passportExpiry.day}
                  onChange={(e) => updateFormData('passportExpiry', { ...formData.passportExpiry, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.passportExpiry.month}
                  onChange={(e) => updateFormData('passportExpiry', { ...formData.passportExpiry, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.passportExpiry.year}
                  onChange={(e) => updateFormData('passportExpiry', { ...formData.passportExpiry, year: e.target.value })}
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

            <FormField label="Emirates ID Expiry Date" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.emiratesIdExpiry.day}
                  onChange={(e) => updateFormData('emiratesIdExpiry', { ...formData.emiratesIdExpiry, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.emiratesIdExpiry.month}
                  onChange={(e) => updateFormData('emiratesIdExpiry', { ...formData.emiratesIdExpiry, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.emiratesIdExpiry.year}
                  onChange={(e) => updateFormData('emiratesIdExpiry', { ...formData.emiratesIdExpiry, year: e.target.value })}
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
                required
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

              <FormField label="City" required>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => updateFormData('city', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter city"
                />
              </FormField>
            </div>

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

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Mobile Number" required>
                <input
                  type="tel"
                  value={formData.mobileNumber}
                  onChange={(e) => updateFormData('mobileNumber', e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter mobile number (numbers only)"
                />
              </FormField>

              <FormField label="Email Address" required>
                <input
                  type="email"
                  value={formData.emailAddress}
                  onChange={(e) => updateFormData('emailAddress', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter email address"
                />
              </FormField>
            </div>

            <FileUpload 
              label="Upload Proof of Address (Utility Bill / Tenancy Contract)" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('proofOfAddress', files[0])}
            />
          </FormSection>
        );

      case 3:
        return (
          <FormSection 
            title="Section 3 - Employment Details" 
            description="Please provide your employment information"
          >
            <FormField label="Business/Profession" required>
              <select
                value={formData.businessProfession}
                onChange={(e) => updateFormData('businessProfession', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Profession</option>
                {occupations.map(occupation => (
                  <option key={occupation} value={occupation}>{occupation}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Employer Name" required>
              <input
                type="text"
                value={formData.employerName}
                onChange={(e) => updateFormData('employerName', e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Enter employer name (text only)"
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

            <FileUpload 
              label="Upload Employment / Salary Certificate" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('employmentCertificate', files[0])}
            />
          </FormSection>
        );

      case 4:
        return (
          <FormSection 
            title="Section 4 - Purchase / Transaction Details" 
            description="Please provide transaction details"
          >
            <FormField label="Item Purchased" required>
              <select
                value={formData.itemPurchased}
                onChange={(e) => updateFormData('itemPurchased', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Item</option>
                <option value="Gold">Gold</option>
                <option value="Diamond">Diamond</option>
                <option value="Other Precious Stones">Other Precious Stones</option>
                <option value="Jewelry">Jewelry</option>
                <option value="Bullion">Bullion</option>
                <option value="Others">Others</option>
              </select>
            </FormField>

            <FormField label="Value of Item" required>
              <div className="flex space-x-2">
                <input
                  type="number"
                  value={formData.valueOfItem}
                  onChange={(e) => updateFormData('valueOfItem', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter value"
                />
                <select
                  value={formData.currency}
                  onChange={(e) => updateFormData('currency', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="AED">AED</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </FormField>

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
                  {Array.from({ length: 125 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>

            <FormField label="Location of Purchase" required>
              <select
                value={formData.locationOfPurchase}
                onChange={(e) => updateFormData('locationOfPurchase', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Location</option>
                {uaeEmirates.map(emirate => (
                  <option key={emirate} value={emirate}>{emirate}</option>
                ))}
              </select>
            </FormField>
          </FormSection>
        );

      case 5:
        return (
          <FormSection 
            title="Section 5 - Payment Method" 
            description="Please provide payment method details"
          >
            <FormField label="Mode of Payment" required>
              <select
                value={formData.modeOfPayment}
                onChange={(e) => updateFormData('modeOfPayment', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Payment Method</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Manager's Cheque">Manager's Cheque</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Crypto">Crypto</option>
                <option value="Combination">Combination</option>
              </select>
            </FormField>

            {formData.modeOfPayment === 'Combination' && (
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Cash/Bank Combination Declaration</h4>
                <p className="text-sm text-gray-600 mb-4">Please enter the allocation percentages:</p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label="Cash Combination (%)" required>
                    <input
                      type="number"
                      value={formData.paymentBreakdown.cash}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, cash: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter cash percentage"
                      min="0"
                      max="100"
                    />
                  </FormField>

                  <FormField label="Bank Combination (%)" required>
                    <input
                      type="number"
                      value={formData.paymentBreakdown.bank}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, bank: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter bank percentage"
                      min="0"
                      max="100"
                    />
                  </FormField>
                </div>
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

      case 6:
        return (
          <FormSection 
            title="Section 6 - Intermediary Usage" 
            description="Please provide intermediary information if applicable"
          >
            <FormField label="Did you use an intermediary?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="usedIntermediary"
                    value="Yes"
                    checked={formData.usedIntermediary === 'Yes'}
                    onChange={(e) => updateFormData('usedIntermediary', e.target.value)}
                    className="mr-2 text-teal-600 focus:ring-teal-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="usedIntermediary"
                    value="No"
                    checked={formData.usedIntermediary === 'No'}
                    onChange={(e) => updateFormData('usedIntermediary', e.target.value)}
                    className="mr-2 text-teal-600 focus:ring-teal-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.usedIntermediary === 'Yes' && (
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
                        className="absolute top-4 right-4 text-red-600 hover:text-red-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                    )}
                    
                    <h5 className="font-medium text-gray-900 mb-4">Intermediary {index + 1}</h5>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField label="Name of Intermediary" required>
                        <input
                          type="text"
                          value={intermediary.name}
                          onChange={(e) => updateIntermediary(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          placeholder="Enter intermediary name"
                        />
                      </FormField>

                      <FormField label="Relationship with UBO" required>
                        <select
                          value={intermediary.relationship}
                          onChange={(e) => updateIntermediary(index, 'relationship', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        >
                          <option value="">Select Relationship</option>
                          <option value="relative">Relative</option>
                          <option value="friend">Friend</option>
                          <option value="business partner">Business Partner</option>
                          <option value="agents/broker">Agents/Broker</option>
                          <option value="spouse">Spouse</option>
                          <option value="child">Child</option>
                        </select>
                      </FormField>
                    </div>

                    <FormField label="Intermediary License Number" required>
                      <input
                        type="text"
                        value={intermediary.licenseNumber}
                        onChange={(e) => updateIntermediary(index, 'licenseNumber', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter license number"
                      />
                    </FormField>

                    <FileUpload 
                      label="Upload Intermediary Agreement" 
                      accept="image/*,.pdf"
                      onChange={(files) => updateIntermediary(index, 'agreement', files[0])}
                    />
                  </div>
                ))}
              </div>
            )}
          </FormSection>
        );

      case 7:
        return (
          <FormSection 
            title="Section 7 - Beneficial Ownership" 
            description="Please provide beneficial ownership information"
          >
            <FormField label="Are you the ultimate beneficial owner?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isUltimateOwner"
                    value="Yes"
                    checked={formData.isUltimateOwner === 'Yes'}
                    onChange={(e) => updateFormData('isUltimateOwner', e.target.value)}
                    className="mr-2 text-teal-600 focus:ring-teal-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isUltimateOwner"
                    value="No"
                    checked={formData.isUltimateOwner === 'No'}
                    onChange={(e) => updateFormData('isUltimateOwner', e.target.value)}
                    className="mr-2 text-teal-600 focus:ring-teal-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.isUltimateOwner === 'No' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">Beneficial Owner Details</h4>
                  <button
                    type="button"
                    onClick={addBeneficialOwner}
                    className="flex items-center px-3 py-2 text-sm bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add UBO
                  </button>
                </div>

                {formData.beneficialOwners.map((owner, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-6 relative">
                    {formData.beneficialOwners.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeBeneficialOwner(index)}
                        className="absolute top-4 right-4 text-red-600 hover:text-red-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                    )}
                    
                    <h5 className="font-medium text-gray-900 mb-4">Beneficial Owner {index + 1}</h5>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField label="Name" required>
                        <input
                          type="text"
                          value={owner.name}
                          onChange={(e) => updateBeneficialOwner(index, 'name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                          placeholder="Enter name"
                        />
                      </FormField>

                      <FormField label="Nationality" required>
                        <select
                          value={owner.nationality}
                          onChange={(e) => updateBeneficialOwner(index, 'nationality', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        >
                          <option value="">Select Nationality</option>
                          {countries.map(country => (
                            <option key={country.code} value={country.code}>{country.name}</option>
                          ))}
                        </select>
                      </FormField>
                    </div>

                    <FormField label="Passport Number" required>
                      <input
                        type="text"
                        value={owner.passportNo}
                        onChange={(e) => updateBeneficialOwner(index, 'passportNo', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                        placeholder="Enter passport number"
                      />
                    </FormField>

                    <FileUpload 
                      label="Upload UBO Documents" 
                      accept="image/*,.pdf"
                      onChange={(files) => updateBeneficialOwner(index, 'documents', files[0])}
                    />
                  </div>
                ))}
              </div>
            )}
          </FormSection>
        );

      case 8:
        return (
          <FormSection 
            title="Section 8 - Transaction Frequency" 
            description="Please provide transaction frequency information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Frequency of Purchases" required>
                <select
                  value={formData.frequencyOfPurchases}
                  onChange={(e) => updateFormData('frequencyOfPurchases', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Frequency</option>
                  <option value="One-time">One-time</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                  <option value="Other">Other</option>
                </select>
              </FormField>

              <FormField label="Transaction Volume" required>
                <select
                  value={formData.transactionVolume}
                  onChange={(e) => updateFormData('transactionVolume', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="">Select Volume</option>
                  <option value="<AED 50,000">&lt;AED 50,000</option>
                  <option value="AED 50,000–250,000">AED 50,000–250,000</option>
                  <option value="AED 250,000–1M">AED 250,000–1M</option>
                  <option value=">AED 1M">&gt;AED 1M</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 9:
        return (
          <FormSection 
            title="Section 9 - Source of Funds" 
            description="Please provide source of funds information"
          >
            <FormField label="Primary Source" required>
              <select
                value={formData.primarySource}
                onChange={(e) => updateFormData('primarySource', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select Primary Source</option>
                {sourceOfFunds.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </FormField>

            <FileUpload 
              label="Upload Supporting Financial Documents (Bank Statement, Payslip, etc.)" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('supportingDocuments', files[0])}
            />
          </FormSection>
        );

      case 10:
        return (
          <FormSection 
            title="Section 10 - PEP Declaration" 
            description="Please provide PEP (Politically Exposed Person) information"
          >
            <FormField label="Are you a Politically Exposed Person (PEP)?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isPEP"
                    value="Yes"
                    checked={formData.isPEP === 'Yes'}
                    onChange={(e) => updateFormData('isPEP', e.target.value)}
                    className="mr-2 text-teal-600 focus:ring-teal-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isPEP"
                    value="No"
                    checked={formData.isPEP === 'No'}
                    onChange={(e) => updateFormData('isPEP', e.target.value)}
                    className="mr-2 text-teal-600 focus:ring-teal-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.isPEP === 'Yes' && (
              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <h4 className="font-semibold text-gray-900">PEP Details</h4>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <FormField label="Position" required>
                    <input
                      type="text"
                      value={formData.pepDetails.position}
                      onChange={(e) => updateFormData('pepDetails', { ...formData.pepDetails, position: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter position"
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

                  <FormField label="Duration" required>
                    <input
                      type="text"
                      value={formData.pepDetails.duration}
                      onChange={(e) => updateFormData('pepDetails', { ...formData.pepDetails, duration: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="Enter duration"
                    />
                  </FormField>
                </div>

                <FileUpload 
                  label="Upload Source of Wealth" 
                  accept="image/*,.pdf"
                  onChange={(files) => updateFormData('sourceOfWealth', files[0])}
                />
              </div>
            )}
          </FormSection>
        );

      case 11:
        return (
          <FormSection 
            title="Section 11 - Tax & Residency" 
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

              <FormField label="Tax Identification Number">
                <input
                  type="text"
                  value={formData.taxIdentificationNumber}
                  onChange={(e) => updateFormData('taxIdentificationNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter tax ID (if applicable)"
                />
              </FormField>
            </div>
          </FormSection>
        );

      case 12:
        return (
          <FormSection 
            title="Section 12 - Uploads" 
            description="Please upload any additional supporting documents"
          >
            <FileUpload 
              label="Upload Any Other Supporting Documents" 
              accept="image/*,.pdf"
              onChange={(files) => updateFormData('otherSupportingDocuments', files[0])}
            />
          </FormSection>
        );

      case 13:
        return (
          <FormSection 
            title="Section 13 - Final Confirmation" 
            description="Review your information and provide final confirmation"
          >
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Review Your Information</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Full Name:</span>
                  <span className="ml-2 text-gray-600">{formData.fullName || 'Not provided'}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <span className="ml-2 text-gray-600">{formData.emailAddress || 'Not provided'}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Item Purchased:</span>
                  <span className="ml-2 text-gray-600">{formData.itemPurchased || 'Not provided'}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Value:</span>
                  <span className="ml-2 text-gray-600">{formData.valueOfItem ? `${formData.valueOfItem} ${formData.currency}` : 'Not provided'}</span>
                </div>
              </div>
            </div>

            <FileUpload 
              label="Upload Signature Image" 
              accept="image/*"
              required
              onChange={(files) => updateFormData('signature', files[0])}
            />

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.termsAccepted}
                  onChange={(e) => updateFormData('termsAccepted', e.target.checked)}
                  className="mt-1 h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  I confirm that all information provided is true, accurate, and complete to the best of my knowledge. 
                  I further agree that all relevant documents will be provided to the appropriate government authorities 
                  for compliance and audit purposes, if and when requested. By ticking this box, I accept these Terms and Conditions.
                </label>
              </div>
            </div>
          </FormSection>
        );

      default:
        return (
          <FormSection 
            title={`Section ${currentSection} - Under Development`} 
            description="This section is being built according to your specifications"
          >
            <div className="text-center py-12">
              <p className="text-gray-600">
                Section {currentSection} content will be implemented here with all the specified fields and validations.
              </p>
            </div>
          </FormSection>
        );
    }
  };

  const canProceed = () => {
    switch (currentSection) {
      case 1:
        return formData.fullName && formData.gender && formData.nationality && formData.passportNumber && formData.emiratesIdNumber;
      case 2:
        return formData.residentialAddress && formData.countryOfResidence && formData.city && formData.emirate && formData.mobileNumber && formData.emailAddress;
      case 3:
        return formData.businessProfession && formData.employerName && formData.employerAddress;
      case 4:
        return formData.itemPurchased && formData.valueOfItem && formData.locationOfPurchase;
      case 5:
        return formData.modeOfPayment;
      case 6:
        return formData.usedIntermediary;
      case 7:
        return formData.isUltimateOwner;
      case 8:
        return formData.frequencyOfPurchases && formData.transactionVolume;
      case 9:
        return formData.primarySource;
      case 10:
        return formData.isPEP;
      case 11:
        return formData.countryOfTaxResidency;
      case 12:
        return true;
      case 13:
        return formData.termsAccepted;
      default:
        return true;
    }
  };

  const handleNext = () => {
    // NUCLEAR GUARD: Check all blocking conditions
    if (isSubmitting || hasSubmitted || submissionBlocked) {
      console.log('🚫 NEXT BLOCKED BY STATE:', { isSubmitting, hasSubmitted, submissionBlocked });
      return;
    }

    if (currentSection < 13) {
      setCurrentSection(currentSection + 1);
    } else if (currentSection === 13 && formData.termsAccepted) {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(1, prev - 1));
  };

  return (
    <FormLayout
      title="Individual Client KYC Form (PMS)"
      subtitle="Precious Metals & Stones - Individual Client"
      backTo="/kyc"
      currentSection={currentSection}
      totalSections={13}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canProceed={canProceed && !isSubmitting && !hasSubmitted && !submissionBlocked}
      isSubmitting={isSubmitting || hasSubmitted || submissionBlocked}
    >
      {renderSection()}
    </FormLayout>
  );
};

export default IndividualKYCPMS;