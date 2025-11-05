import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../../components/FormLayout';
import FormSection from '../../components/FormSection';
import FormField from '../../components/FormField';
import FileUpload from '../../components/FileUpload';
import { countries, uaeEmirates, businessSectors, companyTypes } from '../../data/countries';
import { useFormContext } from '../../context/FormContext';
import { getCountryRiskScore, isFATFListed, isSanctioned } from '../../data/countries';

const CorporateRiskAssessment = () => {
  const navigate = useNavigate();
  const { addSubmission } = useFormContext();
  const [currentSection, setCurrentSection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Section 1 - Company Identity & Profile
    companyName: '',
    sector: '',
    dateOfIncorporation: { day: '', month: '', year: '' },
    registrationValidity: '',
    
    // Section 2 - Legal Structure Risk
    entityType: '',
    frequentOwnershipChanges: '',
    complexNomineeStructure: '',
    
    // Section 3 - Ultimate Beneficial Ownership (UBO)
    shareOfUBO: '',
    transparencyOfUBOChain: '',
    offshoreEntitiesInvolved: '',
    
    // Section 4 - Geographic Risk
    countryOfIncorporation: '',
    countryOfOperations: '',
    fatfGreyBlackListed: '',
    sanctionedJurisdictions: '',
    
    // Section 5 - PEP & Management Risk
    directorsShareholdersPEPs: '',
    seniorManagementPEPs: '',
    
    // Section 6 - Business Activity Risk
    natureOfBusiness: '',
    highRiskSector: '',
    cashIntensiveBusiness: '',
    
    // Section 7 - Source of Funds & Wealth
    primaryRevenueSource: '',
    supportingDocsProvided: '',
    unclearUnverifiableSource: '',
    
    // Section 8 - Transaction Risk
    transactionFrequency: '',
    averageTransactionSize: '',
    useOfThirdPartyAccounts: '',
    
    // Section 9 - Product/Asset Risk
    type: '',
    liquidity: '',
    transactionValueCategory: '',
    
    // Section 10 - Delivery Channel Risk
    onboardingDelivery: '',
    relianceOnIntermediaries: '',
    proxyOrPOAInvolved: '',
    
    // Section 11 - Regulatory & Compliance Risk
    strSarPreviouslyFiled: '',
    amlBreachesInHistory: '',
    goAMLRegistration: '',
    tradeLicenseExpiryDate: { day: '', month: '', year: '' },
    
    // Section 12 - Behavioral Risk
    refusedKYCDocs: '',
    pressuredToBypassAMLChecks: '',
    suddenUnexplainedChangeInActivity: '',
    
    // Section 13 - Adverse Media & Reputation Risk
    negativeMedia: '',
    criminalOrCivilCasesLinked: '',
    
    // Section 14 - Sanctions & Watchlist Screening
    companyDirectorsUBOsOnSanctionsLists: '',
    linkedSuppliersCustomersSanctioned: '',
    
    // Risk Scoring
    sectionScores: {} as { [key: string]: number },
    averageRiskScore: 0,
    finalRiskCategory: '',
    
    // Final
    signature: null,
    completed: false
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      
      // Auto-update FATF and sanctions fields based on country selection
      if (field === 'countryOfIncorporation' || field === 'countryOfOperations') {
        const country = value;
        if (country) {
          updated.fatfGreyBlackListed = isFATFListed(country) ? 'yes' : 'no';
          updated.sanctionedJurisdictions = isSanctioned(country) ? 'yes' : 'no';
        }
      }
      
      // Calculate section scores and overall risk
      const scores = calculateSectionScores(updated);
      updated.sectionScores = scores;
      updated.averageRiskScore = calculateAverageRiskScore(scores);
      updated.finalRiskCategory = getFinalRiskCategory(updated.averageRiskScore);
      
      return updated;
    });
  };

  const calculateSectionScores = (data: any) => {
    const scores: { [key: string]: number } = {};
    
    // Section 1: Company Identity & Profile
    let section1Score = 1;
    if (data.registrationValidity === 'Expired') section1Score += 2;
    scores.section1 = Math.min(5, section1Score);
    
    // Section 2: Legal Structure Risk
    let section2Score = 1;
    if (data.frequentOwnershipChanges === 'yes') section2Score += 1.5;
    if (data.complexNomineeStructure === 'yes') section2Score += 1.5;
    if (data.entityType === 'Sole Proprietorship') section2Score += 1;
    scores.section2 = Math.min(5, section2Score);
    
    // Section 3: UBO Risk
    let section3Score = 1;
    if (data.shareOfUBO === 'None') section3Score += 3;
    else if (data.shareOfUBO === 'Partial') section3Score += 1.5;
    if (data.transparencyOfUBOChain === 'Obscured') section3Score += 2;
    else if (data.transparencyOfUBOChain === 'Layered') section3Score += 1;
    if (data.offshoreEntitiesInvolved === 'yes') section3Score += 1.5;
    scores.section3 = Math.min(5, section3Score);
    
    // Section 4: Geographic Risk
    let section4Score = 1;
    if (data.countryOfIncorporation) {
      section4Score += getCountryRiskScore(data.countryOfIncorporation) - 1;
    }
    if (data.countryOfOperations && data.countryOfOperations !== data.countryOfIncorporation) {
      section4Score += getCountryRiskScore(data.countryOfOperations) - 1;
    }
    if (data.fatfGreyBlackListed === 'yes') section4Score += 2;
    if (data.sanctionedJurisdictions === 'yes') section4Score += 3;
    scores.section4 = Math.min(5, section4Score);
    
    // Section 5: PEP Risk
    let section5Score = 1;
    if (data.directorsShareholdersPEPs === 'yes') section5Score += 3;
    if (data.seniorManagementPEPs === 'yes') section5Score += 2;
    scores.section5 = Math.min(5, section5Score);
    
    // Section 6: Business Activity Risk
    let section6Score = 1;
    const highRiskSectors = ['Real Estate & Construction', 'Precious Metals & Stones (PMS)', 'Financial Services'];
    if (highRiskSectors.includes(data.natureOfBusiness)) section6Score += 2;
    if (data.highRiskSector === 'yes') section6Score += 1.5;
    if (data.cashIntensiveBusiness === 'yes') section6Score += 1.5;
    scores.section6 = Math.min(5, section6Score);
    
    // Section 7: Source of Funds Risk
    let section7Score = 1;
    if (data.supportingDocsProvided === 'no') section7Score += 2;
    if (data.unclearUnverifiableSource === 'yes') section7Score += 2;
    if (data.primaryRevenueSource === 'Other') section7Score += 1;
    scores.section7 = Math.min(5, section7Score);
    
    // Section 8: Transaction Risk
    let section8Score = 1;
    if (data.transactionFrequency === 'High-volume') section8Score += 2;
    else if (data.transactionFrequency === 'Regular') section8Score += 1;
    if (data.averageTransactionSize === '> 200K') section8Score += 2;
    else if (data.averageTransactionSize === '55K–200K') section8Score += 1;
    if (data.useOfThirdPartyAccounts === 'yes') section8Score += 1.5;
    scores.section8 = Math.min(5, section8Score);
    
    // Section 9: Product/Asset Risk
    let section9Score = 1;
    if (data.type === 'Gold' || data.type === 'Diamonds') section9Score += 1.5;
    if (data.liquidity === 'Low') section9Score += 1.5;
    else if (data.liquidity === 'Medium') section9Score += 0.5;
    if (data.transactionValueCategory === '> 10M') section9Score += 2;
    else if (data.transactionValueCategory === 'AED 500K–10M') section9Score += 1;
    scores.section9 = Math.min(5, section9Score);
    
    // Section 10: Delivery Channel Risk
    let section10Score = 1;
    if (data.onboardingDelivery === 'Third-party') section10Score += 2;
    else if (data.onboardingDelivery === 'Online') section10Score += 1;
    if (data.relianceOnIntermediaries === 'Multiple') section10Score += 2;
    else if (data.relianceOnIntermediaries === 'Single') section10Score += 1;
    if (data.proxyOrPOAInvolved === 'yes') section10Score += 1.5;
    scores.section10 = Math.min(5, section10Score);
    
    // Section 11: Regulatory & Compliance Risk
    let section11Score = 1;
    if (data.strSarPreviouslyFiled === 'yes') section11Score += 2;
    if (data.amlBreachesInHistory === 'yes') section11Score += 3;
    if (data.goAMLRegistration === 'no') section11Score += 1;
    // Check if trade license is expired
    if (data.tradeLicenseExpiryDate.year && data.tradeLicenseExpiryDate.month && data.tradeLicenseExpiryDate.day) {
      const expiryDate = new Date(
        parseInt(data.tradeLicenseExpiryDate.year),
        parseInt(data.tradeLicenseExpiryDate.month) - 1,
        parseInt(data.tradeLicenseExpiryDate.day)
      );
      if (expiryDate < new Date()) section11Score += 2;
    }
    scores.section11 = Math.min(5, section11Score);
    
    // Section 12: Behavioral Risk
    let section12Score = 1;
    if (data.refusedKYCDocs === 'yes') section12Score += 2;
    if (data.pressuredToBypassAMLChecks === 'yes') section12Score += 3;
    if (data.suddenUnexplainedChangeInActivity === 'yes') section12Score += 2;
    scores.section12 = Math.min(5, section12Score);
    
    // Section 13: Adverse Media Risk
    let section13Score = 1;
    if (data.negativeMedia === 'Severe') section13Score += 3;
    else if (data.negativeMedia === 'Moderate') section13Score += 1.5;
    if (data.criminalOrCivilCasesLinked === 'yes') section13Score += 2;
    scores.section13 = Math.min(5, section13Score);
    
    // Section 14: Sanctions & Watchlist Risk
    let section14Score = 1;
    if (data.companyDirectorsUBOsOnSanctionsLists === 'yes') section14Score += 4;
    if (data.linkedSuppliersCustomersSanctioned === 'yes') section14Score += 2;
    scores.section14 = Math.min(5, section14Score);
    
    return scores;
  };

  const calculateAverageRiskScore = (scores: { [key: string]: number }) => {
    const scoreValues = Object.values(scores);
    if (scoreValues.length === 0) return 0;
    return scoreValues.reduce((sum, score) => sum + score, 0) / scoreValues.length;
  };

  const getFinalRiskCategory = (averageScore: number) => {
    if (averageScore <= 2.5) return 'Low';
    if (averageScore <= 3.5) return 'Medium';
    return 'High';
  };

  const handleSubmit = async () => {
    if (!formData.companyName.trim()) {
      alert('Please enter company name');
      return;
    }

    if (!formData.signature) {
      alert('Please upload your digital signature');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const submissionData = {
        type: 'risk' as const,
        clientType: 'corporate' as const,
        category: 'AML Risk Assessment',
        clientName: formData.companyName,
        riskScore: formData.averageRiskScore,
        data: formData
      };
      
      await addSubmission(submissionData);
      navigate('/customer-management');
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Failed to submit risk assessment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <FormSection 
            title="Section 1 - Company Identity & Profile" 
            description="Please provide company identification details"
          >
            <FormField label="Company Name" required>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => updateFormData('companyName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Enter company name"
              />
            </FormField>

            <FormField label="Sector" required>
              <select
                value={formData.sector}
                onChange={(e) => updateFormData('sector', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Sector</option>
                <option value="Real Estate">Real Estate</option>
                <option value="PMS">PMS</option>
                <option value="Other">Other</option>
              </select>
            </FormField>

            <FormField label="Date of Incorporation" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.dateOfIncorporation.day}
                  onChange={(e) => updateFormData('dateOfIncorporation', { ...formData.dateOfIncorporation, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfIncorporation.month}
                  onChange={(e) => updateFormData('dateOfIncorporation', { ...formData.dateOfIncorporation, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfIncorporation.year}
                  onChange={(e) => updateFormData('dateOfIncorporation', { ...formData.dateOfIncorporation, year: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Year</option>
                  {Array.from({ length: 100 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>

            <FormField label="Registration Validity" required>
              <select
                value={formData.registrationValidity}
                onChange={(e) => updateFormData('registrationValidity', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Validity</option>
                <option value="Valid">Valid</option>
                <option value="Expired">Expired</option>
              </select>
            </FormField>
          </FormSection>
        );

      case 2:
        return (
          <FormSection 
            title="Section 2 - Legal Structure Risk" 
            description="Please provide legal structure information"
          >
            <FormField label="Entity Type" required>
              <select
                value={formData.entityType}
                onChange={(e) => updateFormData('entityType', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Entity Type</option>
                <option value="LLC">LLC</option>
                <option value="FZ-LLC">FZ-LLC</option>
                <option value="Sole Proprietorship">Sole Proprietorship</option>
                <option value="PJSC">PJSC</option>
                <option value="LLP">LLP</option>
                <option value="LLC - Sole">LLC - Sole</option>
                <option value="Branch Office">Branch Office</option>
                <option value="Representative Office">Representative Office</option>
                <option value="Partnership">Partnership</option>
                <option value="Joint Venture">Joint Venture</option>
                <option value="Holding Company">Holding Company</option>
                <option value="Investment Company">Investment Company</option>
                <option value="Trading Company">Trading Company</option>
                <option value="Service Company">Service Company</option>
                <option value="Manufacturing Company">Manufacturing Company</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Frequent ownership changes?" required>
                <select
                  value={formData.frequentOwnershipChanges}
                  onChange={(e) => updateFormData('frequentOwnershipChanges', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Complex nominee structure?" required>
                <select
                  value={formData.complexNomineeStructure}
                  onChange={(e) => updateFormData('complexNomineeStructure', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 3:
        return (
          <FormSection 
            title="Section 3 - Ultimate Beneficial Ownership (UBO)" 
            description="Please provide UBO information"
          >
            <FormField label="Share of UBO" required>
              <select
                value={formData.shareOfUBO}
                onChange={(e) => updateFormData('shareOfUBO', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Share</option>
                <option value="100%">100%</option>
                <option value="Partial">Partial</option>
                <option value="None">None</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Transparency of UBO chain" required>
                <select
                  value={formData.transparencyOfUBOChain}
                  onChange={(e) => updateFormData('transparencyOfUBOChain', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Transparency</option>
                  <option value="Clear">Clear</option>
                  <option value="Layered">Layered</option>
                  <option value="Obscured">Obscured</option>
                </select>
              </FormField>

              <FormField label="Offshore entities involved?" required>
                <select
                  value={formData.offshoreEntitiesInvolved}
                  onChange={(e) => updateFormData('offshoreEntitiesInvolved', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 4:
        return (
          <FormSection 
            title="Section 4 - Geographic Risk" 
            description="Please provide geographic information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Country of Incorporation" required>
                <select
                  value={formData.countryOfIncorporation}
                  onChange={(e) => updateFormData('countryOfIncorporation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Country of Operations" required>
                <select
                  value={formData.countryOfOperations}
                  onChange={(e) => updateFormData('countryOfOperations', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="FATF Grey/Black Listed involvement?">
                <select
                  value={formData.fatfGreyBlackListed}
                  onChange={(e) => updateFormData('fatfGreyBlackListed', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50"
                  disabled
                >
                  <option value="">Auto-filled based on country</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Sanctioned jurisdictions?">
                <select
                  value={formData.sanctionedJurisdictions}
                  onChange={(e) => updateFormData('sanctionedJurisdictions', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50"
                  disabled
                >
                  <option value="">Auto-filled based on country</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 5:
        return (
          <FormSection 
            title="Section 5 - PEP & Management Risk" 
            description="Please provide PEP and management information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Any Directors/Shareholders PEPs?" required>
                <select
                  value={formData.directorsShareholdersPEPs}
                  onChange={(e) => updateFormData('directorsShareholdersPEPs', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Senior Management/close associates of PEP?" required>
                <select
                  value={formData.seniorManagementPEPs}
                  onChange={(e) => updateFormData('seniorManagementPEPs', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 6:
        return (
          <FormSection 
            title="Section 6 - Business Activity Risk" 
            description="Please provide business activity information"
          >
            <FormField label="Nature of business" required>
              <select
                value={formData.natureOfBusiness}
                onChange={(e) => updateFormData('natureOfBusiness', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Nature of Business</option>
                <option value="Real Estate & Construction">Real Estate & Construction</option>
                <option value="Precious Metals & Stones (PMS)">Precious Metals & Stones (PMS)</option>
                <option value="Financial Services">Financial Services</option>
                <option value="Retail & Wholesale Trade">Retail & Wholesale Trade</option>
                <option value="Hospitality & Tourism">Hospitality & Tourism</option>
                <option value="Oil Gas & Energy">Oil Gas & Energy</option>
                <option value="Transport & Logistics">Transport & Logistics</option>
                <option value="Technology & Telecom">Technology & Telecom</option>
                <option value="Healthcare & Pharmaceuticals">Healthcare & Pharmaceuticals</option>
                <option value="Education & Training">Education & Training</option>
                <option value="Manufacturing & Industrial">Manufacturing & Industrial</option>
                <option value="Agriculture & Food Production">Agriculture & Food Production</option>
                <option value="Professional & Legal Services">Professional & Legal Services</option>
                <option value="Media & Entertainment">Media & Entertainment</option>
                <option value="Charities & Non-Profits">Charities & Non-Profits</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="High-risk sector?" required>
                <select
                  value={formData.highRiskSector}
                  onChange={(e) => updateFormData('highRiskSector', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Cash-intensive business?" required>
                <select
                  value={formData.cashIntensiveBusiness}
                  onChange={(e) => updateFormData('cashIntensiveBusiness', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 7:
        return (
          <FormSection 
            title="Section 7 - Source of Funds & Wealth" 
            description="Please provide source of funds and wealth information"
          >
            <FormField label="Primary revenue source" required>
              <select
                value={formData.primaryRevenueSource}
                onChange={(e) => updateFormData('primaryRevenueSource', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Primary Revenue Source</option>
                <option value="Sales">Sales</option>
                <option value="Investments">Investments</option>
                <option value="Foreign Transfers">Foreign Transfers</option>
                <option value="Other">Other</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Supporting docs provided?" required>
                <select
                  value={formData.supportingDocsProvided}
                  onChange={(e) => updateFormData('supportingDocsProvided', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Unclear/unverifiable source?" required>
                <select
                  value={formData.unclearUnverifiableSource}
                  onChange={(e) => updateFormData('unclearUnverifiableSource', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 8:
        return (
          <FormSection 
            title="Section 8 - Transaction Risk" 
            description="Please provide transaction risk information"
          >
            <FormField label="Transaction Frequency" required>
              <select
                value={formData.transactionFrequency}
                onChange={(e) => updateFormData('transactionFrequency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Frequency</option>
                <option value="One-off">One-off</option>
                <option value="Occasional">Occasional</option>
                <option value="Regular">Regular</option>
                <option value="High-volume">High-volume</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Average transaction size" required>
                <select
                  value={formData.averageTransactionSize}
                  onChange={(e) => updateFormData('averageTransactionSize', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Size</option>
                  <option value="&lt; AED 55K">&lt; AED 55K</option>
                  <option value="55K–200K">55K–200K</option>
                  <option value="&gt; 200K">&gt; 200K</option>
                </select>
              </FormField>

              <FormField label="Use of third-party accounts?" required>
                <select
                  value={formData.useOfThirdPartyAccounts}
                  onChange={(e) => updateFormData('useOfThirdPartyAccounts', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 9:
        return (
          <FormSection 
            title="Section 9 - Product/Asset Risk (for PMS/Real Estate)" 
            description="Please provide product/asset information"
          >
            <FormField label="Type" required>
              <select
                value={formData.type}
                onChange={(e) => updateFormData('type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Type</option>
                <option value="Property">Property</option>
                <option value="Gold">Gold</option>
                <option value="Diamonds">Diamonds</option>
                <option value="Jewellery">Jewellery</option>
                <option value="Watches">Watches</option>
                <option value="Mixed">Mixed</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Liquidity" required>
                <select
                  value={formData.liquidity}
                  onChange={(e) => updateFormData('liquidity', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Liquidity</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </FormField>

              <FormField label="Transaction value category" required>
                <select
                  value={formData.transactionValueCategory}
                  onChange={(e) => updateFormData('transactionValueCategory', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Value Category</option>
                  <option value="less_than_500k_aed">&lt; AED 500K</option>
                  <option value="AED 500K–10M">AED 500K–10M</option>
                  <option value="greater_than_10m_aed">&gt; AED 10M</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 10:
        return (
          <FormSection 
            title="Section 10 - Delivery Channel Risk" 
            description="Please provide delivery channel information"
          >
            <FormField label="Onboarding Delivery" required>
              <select
                value={formData.onboardingDelivery}
                onChange={(e) => updateFormData('onboardingDelivery', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Delivery Method</option>
                <option value="Face-to-face">Face-to-face</option>
                <option value="Online">Online</option>
                <option value="Third-party">Third-party</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Reliance on intermediaries?" required>
                <select
                  value={formData.relianceOnIntermediaries}
                  onChange={(e) => updateFormData('relianceOnIntermediaries', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Reliance</option>
                  <option value="None">None</option>
                  <option value="Single">Single</option>
                  <option value="Multiple">Multiple</option>
                </select>
              </FormField>

              <FormField label="Proxy or POA involved?" required>
                <select
                  value={formData.proxyOrPOAInvolved}
                  onChange={(e) => updateFormData('proxyOrPOAInvolved', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 11:
        return (
          <FormSection 
            title="Section 11 - Regulatory & Compliance Risk" 
            description="Please provide regulatory and compliance information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="STR/SAR previously filed?" required>
                <select
                  value={formData.strSarPreviouslyFiled}
                  onChange={(e) => updateFormData('strSarPreviouslyFiled', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Any AML breaches in history?" required>
                <select
                  value={formData.amlBreachesInHistory}
                  onChange={(e) => updateFormData('amlBreachesInHistory', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>

            <FormField label="GoAML Registration" required>
              <select
                value={formData.goAMLRegistration}
                onChange={(e) => updateFormData('goAMLRegistration', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </FormField>

            <FormField label="Trade License Expiry Date" required>
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.tradeLicenseExpiryDate.day}
                  onChange={(e) => updateFormData('tradeLicenseExpiryDate', { ...formData.tradeLicenseExpiryDate, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.tradeLicenseExpiryDate.month}
                  onChange={(e) => updateFormData('tradeLicenseExpiryDate', { ...formData.tradeLicenseExpiryDate, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.tradeLicenseExpiryDate.year}
                  onChange={(e) => updateFormData('tradeLicenseExpiryDate', { ...formData.tradeLicenseExpiryDate, year: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Year</option>
                  {Array.from({ length: 20 }, (_, i) => {
                    const year = new Date().getFullYear() + i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>
          </FormSection>
        );

      case 12:
        return (
          <FormSection 
            title="Section 12 - Behavioral Risk" 
            description="Please provide behavioral risk information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Refused KYC docs?" required>
                <select
                  value={formData.refusedKYCDocs}
                  onChange={(e) => updateFormData('refusedKYCDocs', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Pressured to bypass AML checks?" required>
                <select
                  value={formData.pressuredToBypassAMLChecks}
                  onChange={(e) => updateFormData('pressuredToBypassAMLChecks', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>

            <FormField label="Sudden/unexplained change in activity?" required>
              <select
                value={formData.suddenUnexplainedChangeInActivity}
                onChange={(e) => updateFormData('suddenUnexplainedChangeInActivity', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </FormField>
          </FormSection>
        );

      case 13:
        return (
          <FormSection 
            title="Section 13 - Adverse Media & Reputation Risk" 
            description="Please provide adverse media and reputation information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Negative media?" required>
                <select
                  value={formData.negativeMedia}
                  onChange={(e) => updateFormData('negativeMedia', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="None">None</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Severe">Severe</option>
                </select>
              </FormField>

              <FormField label="Criminal or civil cases linked?" required>
                <select
                  value={formData.criminalOrCivilCasesLinked}
                  onChange={(e) => updateFormData('criminalOrCivilCasesLinked', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>
          </FormSection>
        );

      case 14:
        return (
          <FormSection 
            title="Section 14 - Sanctions & Watchlist Screening" 
            description="Please complete the final assessment"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Company/Directors/UBOs on sanctions lists?" required>
                <select
                  value={formData.companyDirectorsUBOsOnSanctionsLists}
                  onChange={(e) => updateFormData('companyDirectorsUBOsOnSanctionsLists', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>

              <FormField label="Linked suppliers/customers sanctioned?" required>
                <select
                  value={formData.linkedSuppliersCustomersSanctioned}
                  onChange={(e) => updateFormData('linkedSuppliersCustomersSanctioned', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </FormField>
            </div>

            {/* Real-time Risk Scoring Display */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-6 mt-6">
              <h4 className="font-semibold text-red-800 mb-4 text-lg">Final Risk Assessment</h4>
              
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {formData.averageRiskScore.toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Average Risk Score</div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold mb-2 ${
                    formData.finalRiskCategory === 'Low' ? 'text-green-600' :
                    formData.finalRiskCategory === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {formData.finalRiskCategory || 'Calculating...'}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Risk Category</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    {Object.keys(formData.sectionScores).length}/14
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Sections Completed</div>
                </div>
              </div>

              {/* Section Scores Breakdown */}
              {Object.keys(formData.sectionScores).length > 0 && (
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <h5 className="font-medium text-gray-800 mb-3">Section Scores Breakdown:</h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    {Object.entries(formData.sectionScores).map(([section, score]) => (
                      <div key={section} className="flex justify-between">
                        <span className="text-gray-600">{section.replace('section', 'Sec')}:</span>
                        <span className={`font-bold ${
                          score <= 2.5 ? 'text-green-600' :
                          score <= 3.5 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {score.toFixed(1)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <FileUpload 
              label="Digital Signature" 
              accept="image/*,.pdf"
              required
              onChange={(files) => updateFormData('signature', files[0])}
            />

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                Please review all the information you have provided before submitting. 
                The risk score has been calculated automatically based on your responses.
              </p>
            </div>
          </FormSection>
        );

      default:
        return null;
    }
  };

  const handleNext = () => {
    if (currentSection === 14) {
      handleSubmit();
    } else {
      setCurrentSection(prev => Math.min(prev + 1, 14));
    }
  };

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(prev - 1, 1));
  };

  const canProceed = () => {
    if (currentSection === 14) {
      return formData.companyName.trim() !== '' && 
             formData.signature &&
             !isSubmitting;
    }
    return true;
  };

  return (
    <FormLayout
      title="Corporate AML Risk Assessment"
      subtitle="Complete all 14 sections to submit your risk assessment"
      backTo="/risk-assessment"
      currentSection={currentSection}
      totalSections={14}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canProceed={canProceed()}
      isSubmitting={isSubmitting}
    >
      {renderSection()}
    </FormLayout>
  );
};

export default CorporateRiskAssessment;