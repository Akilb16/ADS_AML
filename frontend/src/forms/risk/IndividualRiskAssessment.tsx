import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../../components/FormLayout';
import FormSection from '../../components/FormSection';
import FormField from '../../components/FormField';
import { countries, getCountryRiskScore, occupations, sourceOfFunds, businessSectors, isFATFListed, isSanctioned } from '../../data/countries';
import { useFormContext } from '../../context/FormContext';
import { submissionLock } from '../../utils/submissionLock';

// Comprehensive Source of Income Options
const sourceOfIncomeOptions = [
  'Salary - Government Employee',
  'Salary - Private Sector Employee',
  'Salary - Semi-Government Employee',
  'Business Income - Sole Proprietorship',
  'Business Income - Partnership',
  'Business Income - Corporate Dividends',
  'Professional Services Income',
  'Freelance Income',
  'Consulting Income',
  'Investment Returns - Stocks',
  'Investment Returns - Bonds',
  'Investment Returns - Mutual Funds',
  'Investment Returns - Real Estate',
  'Rental Income - Residential Property',
  'Rental Income - Commercial Property',
  'Pension Income',
  'Retirement Benefits',
  'Social Security Benefits',
  'Insurance Payouts',
  'Inheritance',
  'Gift from Family',
  'Gift from Friends',
  'Sale of Assets - Real Estate',
  'Sale of Assets - Vehicles',
  'Sale of Assets - Jewelry',
  'Sale of Assets - Investments',
  'Loan Proceeds',
  'Cryptocurrency Trading',
  'Foreign Exchange Trading',
  'Commodity Trading',
  'Royalties - Intellectual Property',
  'Royalties - Mineral Rights',
  'Commission Income',
  'Bonus Payments',
  'Overtime Pay',
  'Tips and Gratuities',
  'Prize Winnings',
  'Lottery Winnings',
  'Gambling Winnings',
  'Alimony/Maintenance',
  'Child Support',
  'Trust Fund Distributions',
  'Scholarship/Grant Money',
  'Government Subsidies',
  'Export Proceeds',
  'Import Trading Profits',
  'Agricultural Income',
  'Mining Income',
  'Oil and Gas Royalties',
  'Patent Licensing',
  'Franchise Income',
  'Affiliate Marketing',
  'Online Business Income',
  'E-commerce Sales',
  'Digital Asset Sales',
  'Art and Collectibles Sales',
  'Antique Sales',
  'Precious Metals Trading',
  'Foreign Remittances',
  'Repatriation of Funds',
  'Settlement Proceeds',
  'Legal Compensation',
  'Insurance Claims',
  'Refunds and Rebates',
  'Other'
];

// Comprehensive Purpose of Purchase Options
const purposeOfPurchaseOptions = [
  // Real Estate Purposes
  'Personal Residence - Primary Home',
  'Personal Residence - Secondary Home',
  'Personal Residence - Vacation Home',
  'Investment Property - Rental Income',
  'Investment Property - Capital Appreciation',
  'Investment Property - Commercial Use',
  'Business Premises - Office Space',
  'Business Premises - Retail Space',
  'Business Premises - Warehouse',
  'Business Premises - Manufacturing Facility',
  'Retirement Planning',
  'Children\'s Future Residence',
  'Family Expansion',
  'Downsizing',
  'Upgrading Current Residence',
  'Relocation for Work',
  'Relocation for Family',
  'Educational Proximity',
  'Healthcare Proximity',
  'Lifestyle Change',
  'Portfolio Diversification',
  'Hedge Against Inflation',
  'Tax Benefits',
  'Visa/Residency Requirements',
  'Safe Haven Investment',
  'Legacy Planning',
  'Estate Planning',
  'Trust Formation',
  'Corporate Investment',
  'Joint Venture',
  'Development Project',
  'Renovation and Resale',
  'Land Banking',
  'Agricultural Use',
  'Industrial Development',
  'Tourism Development',
  'Hospitality Investment',
  
  // PMS Purposes
  'Personal Collection',
  'Investment Portfolio',
  'Wealth Preservation',
  'Inflation Hedge',
  'Currency Hedge',
  'Diversification Strategy',
  'Safe Haven Asset',
  'Jewelry for Personal Use',
  'Jewelry as Gift',
  'Wedding/Engagement Purchase',
  'Anniversary Gift',
  'Religious/Cultural Purposes',
  'Traditional Ceremonies',
  'Festival Purchases',
  'Collector\'s Item',
  'Numismatic Interest',
  'Artistic Appreciation',
  'Antique Collection',
  'Luxury Purchase',
  'Status Symbol',
  'Business Inventory',
  'Trading Purposes',
  'Resale Investment',
  'Manufacturing Input',
  'Industrial Use',
  'Technology Applications',
  'Medical Applications',
  'Research Purposes',
  'Educational Purposes',
  'Museum Collection',
  'Exhibition Purposes',
  'Insurance Replacement',
  'Inheritance Distribution',
  'Trust Asset',
  'Corporate Gift',
  'Employee Incentive',
  'Award/Recognition',
  'Charitable Donation',
  'Religious Offering',
  'Cultural Exchange',
  'Diplomatic Gift',
  'International Trade',
  'Export Business',
  'Import Business',
  'Barter Trade',
  'Commodity Exchange',
  'Futures Trading',
  'Options Trading',
  'Arbitrage Opportunity',
  'Market Speculation',
  'Long-term Hold',
  'Short-term Gain',
  'Emergency Fund',
  'Retirement Savings',
  'Children\'s Education Fund',
  'Healthcare Fund',
  'Travel Fund',
  'Business Expansion',
  'Startup Capital',
  'Working Capital',
  'Debt Collateral',
  'Loan Security',
  'Bank Guarantee',
  'Performance Bond',
  'Contract Security',
  'Legal Settlement',
  'Court Order Compliance',
  'Regulatory Requirement',
  'Compliance Purpose',
  'Audit Requirement',
  'Due Diligence',
  'Risk Management',
  'Asset Protection',
  'Wealth Transfer',
  'Generation Planning',
  'Succession Planning',
  'Family Office Investment',
  'Private Banking Requirement',
  'High Net Worth Strategy',
  'Ultra High Net Worth Planning',
  'Sovereign Wealth Strategy',
  'Institutional Investment',
  'Pension Fund Investment',
  'Insurance Fund Investment',
  'Endowment Investment',
  'Foundation Investment',
  'Charity Investment',
  'NGO Investment',
  'Government Investment',
  'Central Bank Reserve',
  'Strategic Reserve',
  'National Treasure',
  'Cultural Heritage',
  'Historical Preservation',
  'Archaeological Purpose',
  'Scientific Research',
  'Academic Study',
  'Thesis Research',
  'Publication Purpose',
  'Documentary Evidence',
  'Legal Evidence',
  'Forensic Analysis',
  'Insurance Appraisal',
  'Market Analysis',
  'Price Discovery',
  'Benchmark Setting',
  'Standard Reference',
  'Quality Comparison',
  'Authentication Purpose',
  'Certification Requirement',
  'Grading Purpose',
  'Assay Requirement',
  'Purity Testing',
  'Quality Assurance',
  'Brand Development',
  'Marketing Purpose',
  'Promotional Activity',
  'Advertising Campaign',
  'Public Relations',
  'Media Coverage',
  'Press Release',
  'News Article',
  'Magazine Feature',
  'Television Show',
  'Documentary Film',
  'Movie Production',
  'Theater Production',
  'Art Installation',
  'Gallery Exhibition',
  'Auction House',
  'Private Sale',
  'Estate Sale',
  'Liquidation Sale',
  'Distress Sale',
  'Forced Sale',
  'Court Ordered Sale',
  'Bankruptcy Proceeding',
  'Debt Recovery',
  'Asset Recovery',
  'Fraud Investigation',
  'Criminal Investigation',
  'Civil Litigation',
  'Arbitration Proceeding',
  'Mediation Settlement',
  'Dispute Resolution',
  'Conflict Resolution',
  'Peace Agreement',
  'Treaty Compliance',
  'International Agreement',
  'Bilateral Trade',
  'Multilateral Trade',
  'Free Trade Agreement',
  'Customs Union',
  'Economic Partnership',
  'Strategic Alliance',
  'Joint Venture Partnership',
  'Merger and Acquisition',
  'Corporate Restructuring',
  'Business Transformation',
  'Digital Transformation',
  'Technology Upgrade',
  'System Integration',
  'Process Improvement',
  'Operational Excellence',
  'Performance Enhancement',
  'Competitive Advantage',
  'Market Leadership',
  'Industry Dominance',
  'Global Expansion',
  'International Growth',
  'Regional Development',
  'Local Investment',
  'Community Development',
  'Social Impact',
  'Environmental Benefit',
  'Sustainability Initiative',
  'Green Investment',
  'ESG Compliance',
  'Corporate Responsibility',
  'Stakeholder Value',
  'Shareholder Return',
  'Investor Relations',
  'Capital Markets',
  'Public Offering',
  'Private Placement',
  'Venture Capital',
  'Private Equity',
  'Hedge Fund',
  'Mutual Fund',
  'Exchange Traded Fund',
  'Index Fund',
  'Pension Fund',
  'Insurance Fund',
  'Sovereign Fund',
  'Wealth Fund',
  'Investment Fund',
  'Trust Fund',
  'Endowment Fund',
  'Foundation Fund',
  'Charity Fund',
  'Donation Fund',
  'Relief Fund',
  'Emergency Fund',
  'Disaster Relief',
  'Humanitarian Aid',
  'Development Aid',
  'Foreign Aid',
  'International Cooperation',
  'Technical Assistance',
  'Capacity Building',
  'Knowledge Transfer',
  'Technology Transfer',
  'Best Practice Sharing',
  'Experience Exchange',
  'Cultural Exchange',
  'Educational Exchange',
  'Academic Exchange',
  'Research Collaboration',
  'Scientific Cooperation',
  'Innovation Partnership',
  'Development Partnership',
  'Strategic Partnership',
  'Long-term Partnership',
  'Sustainable Partnership',
  'Mutual Benefit',
  'Win-Win Situation',
  'Shared Value Creation',
  'Collective Impact',
  'Common Good',
  'Public Interest',
  'National Interest',
  'Regional Interest',
  'Global Interest',
  'Universal Benefit',
  'Humanity\'s Benefit',
  'Future Generations',
  'Legacy Creation',
  'Heritage Preservation',
  'Cultural Preservation',
  'Traditional Preservation',
  'Historical Documentation',
  'Memory Keeping',
  'Story Telling',
  'Narrative Building',
  'Identity Formation',
  'Brand Building',
  'Reputation Management',
  'Image Enhancement',
  'Perception Improvement',
  'Relationship Building',
  'Network Expansion',
  'Community Building',
  'Social Capital',
  'Human Capital',
  'Intellectual Capital',
  'Knowledge Capital',
  'Innovation Capital',
  'Creative Capital',
  'Cultural Capital',
  'Spiritual Capital',
  'Emotional Capital',
  'Psychological Capital',
  'Physical Capital',
  'Natural Capital',
  'Environmental Capital',
  'Ecological Capital',
  'Biodiversity Capital',
  'Climate Capital',
  'Carbon Credit',
  'Green Credit',
  'Sustainability Credit',
  'ESG Credit',
  'Impact Credit',
  'Social Credit',
  'Community Credit',
  'Local Credit',
  'Regional Credit',
  'National Credit',
  'International Credit',
  'Global Credit',
  'Universal Credit',
  'Other'
];

const IndividualRiskAssessment = () => {
  const navigate = useNavigate();
  const { addSubmission } = useFormContext();
  const [currentSection, setCurrentSection] = useState(1);
  const [sectionScores, setSectionScores] = useState<number[]>(new Array(14).fill(1));
  const [overallScore, setOverallScore] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submissionBlocked, setSubmissionBlocked] = useState(false);
  
  const [formData, setFormData] = useState({
    // Section 1 - Customer Identity & Profile
    fullName: '',
    dateOfBirth: '',
    nationality: '',
    emiratesId: '',
    passportNo: '',
    occupation: '',
    occupationOther: '',
    organization: '',
    
    // Section 2 - Residency & Geographic Exposure
    countryOfResidence: '',
    dualNationalities: '',
    additionalNationality: '',
    fatfListed: '',
    sanctionedCountry: '',
    
    // Section 3 - PEP Risk
    pepStatus: '',
    isPEP: '',
    pepDetails: { position: '', country: '', duration: '' },
    
    // Section 4 - UBO Disclosure
    soleOwner: '',
    nomineeArrangements: '',
    fullDisclosure: '',
    
    // Section 5 - Source of Funds & Wealth
    primarySource: '',
    proofProvided: '',
    unverifiableSources: '',
    
    // Section 6 - Transaction Purpose & Nature
    transactionPurpose: '',
    consistentWithIncome: '',
    clarityOfJustification: '',
    
    // Section 7 - Property/Asset Value Risk
    transactionValueBracket: '',
    paymentMethod: '',
    
    // Section 8 - Transaction Frequency Risk
    transactionFrequency: '',
    structuringBehavior: '',
    
    // Section 9 - Delivery Channel Risk
    deliveryChannel: '',
    thirdPartyReliance: '',
    onlineOnlyEngagement: '',
    
    // Section 10 - Intermediary & Proxy Risk
    intermediaryUse: '',
    powerOfAttorney: '',
    
    // Section 11 - Regulatory & Compliance Risk
    previousSAR: '',
    regulatoryBreaches: '',
    licenseValidity: '',
    
    // Section 12 - Behavioral Risk
    avoidedDocuments: '',
    skippedChecks: '',
    uncooperativeBehavior: '',
    
    // Section 13 - Adverse Media & Reputational Risk
    negativeMedia: '',
    courtCases: '',
    
    // Section 14 - Sanctions & Watchlist Screening
    sanctionsMatch: '',
    associatedEntities: '',
    
    completed: false
  });

  const updateFormData = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    
    // Clear occupationOther when occupation is not "Other"
    if (field === 'occupation' && value !== 'Other') {
      setFormData(prev => ({ ...prev, occupationOther: '' }));
    }
    setFormData(newData);
    
    // Auto-populate FATF and sanctions status based on nationality/residence
    if (field === 'nationality' || field === 'countryOfResidence' || field === 'additionalNationality') {
      if (value) {
        const fatfListed = isFATFListed(value);
        const sanctioned = isSanctioned(value);
        newData.fatfListed = fatfListed ? 'Yes' : 'No';
        newData.sanctionedCountry = sanctioned ? 'Yes' : 'No';
        setFormData(newData);
      }
    }
    
    calculateSectionScore(currentSection, newData);
  };

  const calculateSectionScore = (section: number, data: any) => {
    let score = 1;
    
    switch (section) {
      case 1: // Customer Identity & Profile
        if (data.nationality) {
          score = Math.max(score, getCountryRiskScore(data.nationality));
        }
        if (data.occupation === 'PEP' || data.occupation === 'Government Official') score += 2;
        break;
        
      case 2: // Residency & Geographic Exposure
        if (data.countryOfResidence) {
          score = Math.max(score, getCountryRiskScore(data.countryOfResidence));
        }
        if (data.dualNationalities === 'Yes') score += 1;
        if (data.additionalNationality) {
          score = Math.max(score, getCountryRiskScore(data.additionalNationality));
        }
        if (data.fatfListed === 'Yes') score += 2;
        if (data.sanctionedCountry === 'Yes') score = 5;
        break;
        
      case 3: // PEP Risk
        if (data.pepStatus === 'Domestic') score = 4;
        if (data.pepStatus === 'Foreign') score = 5;
        if (data.isPEP === 'Yes') score = 5;
        break;
        
      case 4: // UBO Disclosure
        if (data.soleOwner === 'No') score += 1;
        if (data.nomineeArrangements === 'Yes') score += 3;
        if (data.fullDisclosure === 'Partial') score += 2;
        if (data.fullDisclosure === 'No') score = 5;
        break;
        
      case 5: // Source of Funds & Wealth
        if (data.proofProvided === 'No') score += 3;
        if (data.unverifiableSources === 'Yes') score = 5;
        if (data.primarySource === 'Gift/Inheritance') score += 1;
        if (data.primarySource === 'Investment') score += 1;
        break;
        
      case 6: // Transaction Purpose & Nature
        if (data.consistentWithIncome === 'No') score += 3;
        if (data.clarityOfJustification === 'Needs clarification') score += 2;
        if (data.clarityOfJustification === 'Unknown') score = 5;
        if (data.transactionPurpose === 'Speculative Purchase') score += 2;
        break;
        
      case 7: // Property/Asset Value Risk
        if (data.transactionValueBracket === 'AED 2M–10M') score = 3;
        if (data.transactionValueBracket === 'AED 10M+') score = 4;
        if (data.paymentMethod === 'Cash') score += 3;
        if (data.paymentMethod === 'Crypto') score = 5;
        if (data.paymentMethod === 'Offshore') score += 2;
        break;
        
      case 8: // Transaction Frequency Risk
        if (data.transactionFrequency === 'Regular') score = 3;
        if (data.transactionFrequency === 'High-volume') score = 4;
        if (data.structuringBehavior === 'Yes') score = 5;
        break;
        
      case 9: // Delivery Channel Risk
        if (data.deliveryChannel === 'Non-face-to-face') score += 2;
        if (data.thirdPartyReliance === 'Yes') score += 1;
        if (data.onlineOnlyEngagement === 'Yes') score += 2;
        break;
        
      case 10: // Intermediary & Proxy Risk
        if (data.intermediaryUse === 'Single') score += 1;
        if (data.intermediaryUse === 'Multiple') score += 3;
        if (data.powerOfAttorney === 'Yes') score += 2;
        break;
        
      case 11: // Regulatory & Compliance Risk
        if (data.previousSAR === 'Yes') score = 5;
        if (data.regulatoryBreaches === 'Yes') score += 3;
        if (data.licenseValidity === 'Expired') score += 2;
        if (data.licenseValidity === 'None') score += 1;
        break;
        
      case 12: // Behavioral Risk
        if (data.avoidedDocuments === 'Yes') score += 3;
        if (data.skippedChecks === 'Yes') score = 5;
        if (data.uncooperativeBehavior === 'Yes') score += 3;
        break;
        
      case 13: // Adverse Media & Reputational Risk
        if (data.negativeMedia === 'Moderate') score = 3;
        if (data.negativeMedia === 'Severe') score = 5;
        if (data.courtCases === 'Yes') score += 2;
        break;
        
      case 14: // Sanctions & Watchlist Screening
        if (data.sanctionsMatch === 'Yes') score = 5;
        if (data.associatedEntities === 'Yes') score += 3;
        break;
    }
    
    const newSectionScores = [...sectionScores];
    newSectionScores[section - 1] = Math.min(5, Math.max(1, score));
    setSectionScores(newSectionScores);
    
    const newOverallScore = newSectionScores.reduce((sum, s) => sum + s, 0) / 14;
    setOverallScore(newOverallScore);
  };

  const getRiskCategory = (score: number) => {
    if (score <= 2.5) return { label: 'Low Risk', color: 'text-green-600', bg: 'bg-green-100' };
    if (score <= 3.5) return { label: 'Medium Risk', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { label: 'High Risk', color: 'text-red-600', bg: 'bg-red-100' };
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

    const submissionData = {
      type: 'risk',
      clientType: 'individual',
      category: 'AML Risk Assessment',
      clientName: formData.fullName,
      data: formData,
      riskScore: overallScore
    };
    
    console.log('Submitting Individual Risk Assessment:', submissionData);
    
    try {
      await addSubmission(submissionData);
      console.log('Individual Risk Assessment submission successful, navigating to customer management');
      navigate('/customer-management');
    } catch (error) {
      console.error('Individual Risk Assessment submission failed:', error);
      
      // Only reset on actual error - allow retry
      setIsSubmitting(false);
      setHasSubmitted(false);
      setSubmissionBlocked(false);
      
      alert('Failed to submit risk assessment. Please try again.');
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <FormSection 
            title="Section 1 - Customer Identity & Profile" 
            description="Basic customer identification and profile information"
          >
            <FormField label="Full Name" required>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => updateFormData('fullName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Enter full name"
              />
            </FormField>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Date of Birth" required>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </FormField>

              <FormField label="Nationality" required>
                <select
                  value={formData.nationality}
                  onChange={(e) => updateFormData('nationality', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Nationality</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Emirates ID" required>
                <input
                  type="text"
                  value={formData.emiratesId}
                  onChange={(e) => updateFormData('emiratesId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter Emirates ID"
                />
              </FormField>

              <FormField label="Passport No" required>
                <input
                  type="text"
                  value={formData.passportNo}
                  onChange={(e) => updateFormData('passportNo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter passport number"
                />
              </FormField>
            </div>

            <FormField label="Occupation" required>
              <select
                value={formData.occupation}
                onChange={(e) => updateFormData('occupation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Occupation</option>
                {occupations.map(occupation => (
                  <option key={occupation} value={occupation}>{occupation}</option>
                ))}
              </select>
            </FormField>

            {formData.occupation === 'Other' && (
              <FormField label="Please specify your occupation" required>
                <input
                  type="text"
                  value={formData.occupationOther}
                  onChange={(e) => updateFormData('occupationOther', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter your occupation"
                />
              </FormField>
            )}

            <FormField label="Organization/Company Name" required>
              <input
                type="text"
                value={formData.organization}
                onChange={(e) => updateFormData('organization', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Enter your organization or company name"
              />
            </FormField>

            <FormField label="Source of Income" required>
              <select
                value={formData.sourceOfIncome}
                onChange={(e) => updateFormData('sourceOfIncome', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Source of Income</option>
                {sourceOfIncomeOptions.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Purpose of Purchase" required>
              <select
                value={formData.purposeOfPurchase}
                onChange={(e) => updateFormData('purposeOfPurchase', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Purpose</option>
                {purposeOfPurchaseOptions.map(purpose => (
                  <option key={purpose} value={purpose}>{purpose}</option>
                ))}
              </select>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 1 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[0].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 2:
        return (
          <FormSection 
            title="Section 2 - Residency & Geographic Exposure" 
            description="Geographic risk assessment based on residence and nationality"
          >
            <FormField label="Country of Residence" required>
              <select
                value={formData.countryOfResidence}
                onChange={(e) => updateFormData('countryOfResidence', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Country of Residence</option>
                {countries.map(country => (
                  <option key={country.code} value={country.code}>{country.name}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Dual/Multiple Nationalities?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="dualNationalities"
                    value="Yes"
                    checked={formData.dualNationalities === 'Yes'}
                    onChange={(e) => updateFormData('dualNationalities', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="dualNationalities"
                    value="No"
                    checked={formData.dualNationalities === 'No'}
                    onChange={(e) => updateFormData('dualNationalities', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.dualNationalities === 'Yes' && (
              <FormField label="Additional Nationality" required>
                <select
                  value={formData.additionalNationality}
                  onChange={(e) => updateFormData('additionalNationality', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="">Select Additional Nationality</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.code}>{country.name}</option>
                  ))}
                </select>
              </FormField>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="FATF Grey/Black Listed?" required>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="fatfListed"
                      value="Yes"
                      checked={formData.fatfListed === 'Yes'}
                      onChange={(e) => updateFormData('fatfListed', e.target.value)}
                      className="mr-2 text-red-600 focus:ring-red-500"
                      disabled
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="fatfListed"
                      value="No"
                      checked={formData.fatfListed === 'No'}
                      onChange={(e) => updateFormData('fatfListed', e.target.value)}
                      className="mr-2 text-red-600 focus:ring-red-500"
                      disabled
                    />
                    No
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">Auto-populated based on nationality</p>
              </FormField>

              <FormField label="High-Risk/Sanctioned Country?" required>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="sanctionedCountry"
                      value="Yes"
                      checked={formData.sanctionedCountry === 'Yes'}
                      onChange={(e) => updateFormData('sanctionedCountry', e.target.value)}
                      className="mr-2 text-red-600 focus:ring-red-500"
                      disabled
                    />
                    Yes
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="sanctionedCountry"
                      value="No"
                      checked={formData.sanctionedCountry === 'No'}
                      onChange={(e) => updateFormData('sanctionedCountry', e.target.value)}
                      className="mr-2 text-red-600 focus:ring-red-500"
                      disabled
                    />
                    No
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">Auto-populated based on nationality</p>
              </FormField>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 2 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[1].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 3:
        return (
          <FormSection 
            title="Section 3 - PEP (Politically Exposed Person) Risk" 
            description="Assessment of political exposure and associated risks"
          >
            <FormField label="PEP Status" required>
              <select
                value={formData.pepStatus}
                onChange={(e) => updateFormData('pepStatus', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select PEP Status</option>
                <option value="None">None</option>
                <option value="Domestic">Domestic</option>
                <option value="Foreign">Foreign</option>
              </select>
            </FormField>

            <FormField label="Are you a Politically Exposed Person (PEP)?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="isPEP"
                    value="Yes"
                    checked={formData.isPEP === 'Yes'}
                    onChange={(e) => updateFormData('isPEP', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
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
                    className="mr-2 text-red-600 focus:ring-red-500"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Enter position"
                    />
                  </FormField>

                  <FormField label="Country" required>
                    <select
                      value={formData.pepDetails.country}
                      onChange={(e) => updateFormData('pepDetails', { ...formData.pepDetails, country: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      placeholder="Enter duration"
                    />
                  </FormField>
                </div>
              </div>
            )}

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 3 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[2].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 4:
        return (
          <FormSection 
            title="Section 4 - UBO (Ultimate Beneficial Owner) Disclosure" 
            description="Assessment of beneficial ownership transparency"
          >
            <FormField label="Is client sole owner of assets?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="soleOwner"
                    value="Yes"
                    checked={formData.soleOwner === 'Yes'}
                    onChange={(e) => updateFormData('soleOwner', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="soleOwner"
                    value="No"
                    checked={formData.soleOwner === 'No'}
                    onChange={(e) => updateFormData('soleOwner', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Any nominee arrangements?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="nomineeArrangements"
                    value="Yes"
                    checked={formData.nomineeArrangements === 'Yes'}
                    onChange={(e) => updateFormData('nomineeArrangements', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="nomineeArrangements"
                    value="No"
                    checked={formData.nomineeArrangements === 'No'}
                    onChange={(e) => updateFormData('nomineeArrangements', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Full disclosure provided?" required>
              <select
                value={formData.fullDisclosure}
                onChange={(e) => updateFormData('fullDisclosure', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Disclosure Level</option>
                <option value="Yes">Yes</option>
                <option value="Partial">Partial</option>
                <option value="No">No</option>
              </select>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 4 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[3].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 5:
        return (
          <FormSection 
            title="Section 5 - Source of Funds & Wealth" 
            description="Assessment of fund sources and wealth verification"
          >
            <FormField label="Primary Source" required>
              <select
                value={formData.primarySource}
                onChange={(e) => updateFormData('primarySource', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Primary Source</option>
                {sourceOfFunds.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Proof of Source of Funds provided?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="proofProvided"
                    value="Yes"
                    checked={formData.proofProvided === 'Yes'}
                    onChange={(e) => updateFormData('proofProvided', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="proofProvided"
                    value="No"
                    checked={formData.proofProvided === 'No'}
                    onChange={(e) => updateFormData('proofProvided', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Any unverifiable/unknown sources?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="unverifiableSources"
                    value="Yes"
                    checked={formData.unverifiableSources === 'Yes'}
                    onChange={(e) => updateFormData('unverifiableSources', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="unverifiableSources"
                    value="No"
                    checked={formData.unverifiableSources === 'No'}
                    onChange={(e) => updateFormData('unverifiableSources', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 5 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[4].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 6:
        return (
          <FormSection 
            title="Section 6 - Transaction Purpose & Nature" 
            description="Assessment of transaction purpose and consistency"
          >
            <FormField label="Declared purpose of transaction" required>
              <select
                value={formData.transactionPurpose}
                onChange={(e) => updateFormData('transactionPurpose', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Transaction Purpose</option>
                <option value="Personal Use">Personal Use</option>
                <option value="Business Operations">Business Operations</option>
                <option value="Investment">Investment</option>
                <option value="Asset Holding">Asset Holding</option>
                <option value="Rental Income">Rental Income</option>
                <option value="Resale / Trading">Resale / Trading</option>
                <option value="Speculative Purchase">Speculative Purchase</option>
                <option value="Cross-Border Trade / Import-Export">Cross-Border Trade / Import-Export</option>
                <option value="Wealth Preservation">Wealth Preservation</option>
                <option value="Inheritance / Family Transfer">Inheritance / Family Transfer</option>
                <option value="Other">Other</option>
              </select>
            </FormField>

            <FormField label="Consistent with income level?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="consistentWithIncome"
                    value="Yes"
                    checked={formData.consistentWithIncome === 'Yes'}
                    onChange={(e) => updateFormData('consistentWithIncome', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="consistentWithIncome"
                    value="No"
                    checked={formData.consistentWithIncome === 'No'}
                    onChange={(e) => updateFormData('consistentWithIncome', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Clarity of transaction justification" required>
              <select
                value={formData.clarityOfJustification}
                onChange={(e) => updateFormData('clarityOfJustification', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Clarity Level</option>
                <option value="Clear">Clear</option>
                <option value="Needs clarification">Needs clarification</option>
                <option value="Unknown">Unknown</option>
              </select>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 6 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[5].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 7:
        return (
          <FormSection 
            title="Section 7 - Property / Asset Value Risk" 
            description="Assessment of transaction value and payment method risks"
          >
            <FormField label="Transaction Value Bracket" required>
              <select
                value={formData.transactionValueBracket}
                onChange={(e) => updateFormData('transactionValueBracket', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Value Bracket</option>
                <option value="less_than_500k">&lt; AED 500K</option>
                <option value="AED 500K–2M">AED 500K–2M</option>
                <option value="AED 2M–10M">AED 2M–10M</option>
                <option value="AED 10M+">AED 10M+</option>
              </select>
            </FormField>

            <FormField label="Payment Method" required>
              <select
                value={formData.paymentMethod}
                onChange={(e) => updateFormData('paymentMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Payment Method</option>
                <option value="Bank">Bank</option>
                <option value="Manager's Cheque">Manager's Cheque</option>
                <option value="Cash">Cash</option>
                <option value="Crypto">Crypto</option>
                <option value="Offshore">Offshore</option>
                <option value="Combination">Combination</option>
              </select>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 7 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[6].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 8:
        return (
          <FormSection 
            title="Section 8 - Transaction Frequency Risk" 
            description="Assessment of transaction patterns and structuring behavior"
          >
            <FormField label="Transaction frequency risk" required>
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

            <FormField label="Any structuring behavior observed?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="structuringBehavior"
                    value="Yes"
                    checked={formData.structuringBehavior === 'Yes'}
                    onChange={(e) => updateFormData('structuringBehavior', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="structuringBehavior"
                    value="No"
                    checked={formData.structuringBehavior === 'No'}
                    onChange={(e) => updateFormData('structuringBehavior', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 8 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[7].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 9:
        return (
          <FormSection 
            title="Section 9 - Delivery Channel Risk" 
            description="Assessment of customer onboarding and engagement channels"
          >
            <FormField label="Delivery channel" required>
              <select
                value={formData.deliveryChannel}
                onChange={(e) => updateFormData('deliveryChannel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Delivery Channel</option>
                <option value="Face-to-face">Face-to-face</option>
                <option value="Non-face-to-face">Non-face-to-face onboarding</option>
              </select>
            </FormField>

            <FormField label="Reliance on Third Parties?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="thirdPartyReliance"
                    value="Yes"
                    checked={formData.thirdPartyReliance === 'Yes'}
                    onChange={(e) => updateFormData('thirdPartyReliance', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="thirdPartyReliance"
                    value="No"
                    checked={formData.thirdPartyReliance === 'No'}
                    onChange={(e) => updateFormData('thirdPartyReliance', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Online-only engagement?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="onlineOnlyEngagement"
                    value="Yes"
                    checked={formData.onlineOnlyEngagement === 'Yes'}
                    onChange={(e) => updateFormData('onlineOnlyEngagement', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="onlineOnlyEngagement"
                    value="No"
                    checked={formData.onlineOnlyEngagement === 'No'}
                    onChange={(e) => updateFormData('onlineOnlyEngagement', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 9 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[8].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 10:
        return (
          <FormSection 
            title="Section 10 - Intermediary & Proxy Risk" 
            description="Assessment of intermediary usage and proxy arrangements"
          >
            <FormField label="Use of Brokers / Agents / Lawyers?" required>
              <select
                value={formData.intermediaryUse}
                onChange={(e) => updateFormData('intermediaryUse', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Intermediary Usage</option>
                <option value="None">None</option>
                <option value="Single">Single</option>
                <option value="Multiple">Multiple</option>
              </select>
            </FormField>

            <FormField label="Power of Attorney used?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="powerOfAttorney"
                    value="Yes"
                    checked={formData.powerOfAttorney === 'Yes'}
                    onChange={(e) => updateFormData('powerOfAttorney', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="powerOfAttorney"
                    value="No"
                    checked={formData.powerOfAttorney === 'No'}
                    onChange={(e) => updateFormData('powerOfAttorney', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 10 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[9].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 11:
        return (
          <FormSection 
            title="Section 11 - Regulatory & Compliance Risk" 
            description="Assessment of regulatory history and compliance status"
          >
            <FormField label="Previous SAR/STR filed?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="previousSAR"
                    value="Yes"
                    checked={formData.previousSAR === 'Yes'}
                    onChange={(e) => updateFormData('previousSAR', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="previousSAR"
                    value="No"
                    checked={formData.previousSAR === 'No'}
                    onChange={(e) => updateFormData('previousSAR', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Regulatory breaches in history?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="regulatoryBreaches"
                    value="Yes"
                    checked={formData.regulatoryBreaches === 'Yes'}
                    onChange={(e) => updateFormData('regulatoryBreaches', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="regulatoryBreaches"
                    value="No"
                    checked={formData.regulatoryBreaches === 'No'}
                    onChange={(e) => updateFormData('regulatoryBreaches', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Trade/Professional License Validity" required>
              <select
                value={formData.licenseValidity}
                onChange={(e) => updateFormData('licenseValidity', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select License Status</option>
                <option value="Valid">Valid</option>
                <option value="Expired">Expired</option>
                <option value="None">None</option>
              </select>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 11 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[10].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 12:
        return (
          <FormSection 
            title="Section 12 - Behavioral Risk" 
            description="Assessment of customer behavior and cooperation"
          >
            <FormField label="Did the client avoid giving ID or documents?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="avoidedDocuments"
                    value="Yes"
                    checked={formData.avoidedDocuments === 'Yes'}
                    onChange={(e) => updateFormData('avoidedDocuments', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="avoidedDocuments"
                    value="No"
                    checked={formData.avoidedDocuments === 'No'}
                    onChange={(e) => updateFormData('avoidedDocuments', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Did the client try to skip checks?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="skippedChecks"
                    value="Yes"
                    checked={formData.skippedChecks === 'Yes'}
                    onChange={(e) => updateFormData('skippedChecks', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="skippedChecks"
                    value="No"
                    checked={formData.skippedChecks === 'No'}
                    onChange={(e) => updateFormData('skippedChecks', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Was the client uncooperative or acting suspicious?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="uncooperativeBehavior"
                    value="Yes"
                    checked={formData.uncooperativeBehavior === 'Yes'}
                    onChange={(e) => updateFormData('uncooperativeBehavior', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="uncooperativeBehavior"
                    value="No"
                    checked={formData.uncooperativeBehavior === 'No'}
                    onChange={(e) => updateFormData('uncooperativeBehavior', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 12 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[11].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 13:
        return (
          <FormSection 
            title="Section 13 - Adverse Media & Reputational Risk" 
            description="Assessment of negative media coverage and legal issues"
          >
            <FormField label="Any negative news about the client?" required>
              <select
                value={formData.negativeMedia}
                onChange={(e) => updateFormData('negativeMedia', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Media Status</option>
                <option value="None">None – No issues found</option>
                <option value="Moderate">Moderate – Some negative articles but not serious</option>
                <option value="Severe">Severe – Serious allegations (fraud, money laundering, crime links)</option>
              </select>
            </FormField>

            <FormField label="Any court cases or legal issues linked to the client?" required>
              <select
                value={formData.courtCases}
                onChange={(e) => updateFormData('courtCases', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              >
                <option value="">Select Court Case Status</option>
                <option value="Yes">Yes – Criminal or civil cases found</option>
                <option value="No">No – No cases found</option>
              </select>
            </FormField>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 13 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[12].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      case 14:
        return (
          <FormSection 
            title="Section 14 - Sanctions & Watchlist Screening" 
            description="Final sanctions and watchlist verification"
          >
            <FormField label="Name match on UN, OFAC, EU, UAE list?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="sanctionsMatch"
                    value="Yes"
                    checked={formData.sanctionsMatch === 'Yes'}
                    onChange={(e) => updateFormData('sanctionsMatch', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="sanctionsMatch"
                    value="No"
                    checked={formData.sanctionsMatch === 'No'}
                    onChange={(e) => updateFormData('sanctionsMatch', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            <FormField label="Associated entities on list?" required>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="associatedEntities"
                    value="Yes"
                    checked={formData.associatedEntities === 'Yes'}
                    onChange={(e) => updateFormData('associatedEntities', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="associatedEntities"
                    value="No"
                    checked={formData.associatedEntities === 'No'}
                    onChange={(e) => updateFormData('associatedEntities', e.target.value)}
                    className="mr-2 text-red-600 focus:ring-red-500"
                  />
                  No
                </label>
              </div>
            </FormField>

            {/* Final Risk Assessment Results */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 mt-8 border border-red-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Final Risk Assessment Results</h3>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-700">Section Scores</h4>
                  {sectionScores.map((score, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200">
                      <span className="text-sm text-gray-600">Section {index + 1}</span>
                      <span className="font-bold text-red-600">{score.toFixed(1)}/5.0</span>
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <div className="mb-6">
                    <div className="text-6xl font-bold text-red-600 mb-2">
                      {overallScore.toFixed(2)}
                    </div>
                    <div className="text-lg text-gray-600">Overall Risk Score</div>
                  </div>
                  
                  <div className={`inline-flex items-center px-6 py-3 rounded-full text-lg font-bold border-2 ${getRiskCategory(overallScore).bg} ${getRiskCategory(overallScore).color} border-current`}>
                    {getRiskCategory(overallScore).label}
                  </div>
                  
                  <div className="mt-6 text-sm text-gray-600">
                    <p className="mb-2"><strong>Risk Categories:</strong></p>
                    <p>• Low Risk: 1.0–2.5</p>
                    <p>• Medium Risk: 2.6–3.5</p>
                    <p>• High Risk: 3.6–5.0</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">Compliance Recommendations:</h4>
                <div className="text-sm text-gray-600 space-y-2">
                  {overallScore <= 2.5 && (
                    <>
                      <p>• Standard monitoring and documentation required</p>
                      <p>• Regular review cycle: Annual</p>
                      <p>• Enhanced due diligence: Not required</p>
                    </>
                  )}
                  {overallScore > 2.5 && overallScore <= 3.5 && (
                    <>
                      <p>• Enhanced due diligence required</p>
                      <p>• Regular review cycle: Semi-annual</p>
                      <p>• Senior management approval recommended</p>
                      <p>• Additional source of funds verification</p>
                    </>
                  )}
                  {overallScore > 3.5 && (
                    <>
                      <p>• Intensive monitoring and senior approval required</p>
                      <p>• Regular review cycle: Quarterly</p>
                      <p>• Consider filing SAR/STR if suspicious activity detected</p>
                      <p>• Comprehensive source of wealth documentation required</p>
                      <p>• Ongoing transaction monitoring essential</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Section 14 Risk Score:</span>
                <span className="text-lg font-bold text-red-600">{sectionScores[13].toFixed(1)}/5.0</span>
              </div>
            </div>
          </FormSection>
        );

      default:
        return (
          <FormSection 
            title={`Section ${currentSection} - Under Development`} 
            description="This section is being built with automated risk scoring"
          >
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">
                Section {currentSection} content will be implemented here with automated risk scoring based on AML/CFT measures.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 inline-block">
                <div className="text-sm text-gray-600">Current Section Score:</div>
                <div className="text-2xl font-bold text-red-600">{sectionScores[currentSection - 1].toFixed(1)}/5.0</div>
              </div>
            </div>
          </FormSection>
        );
    }
  };

  const canProceed = () => {
    switch (currentSection) {
      case 1:
        return formData.fullName && formData.nationality && formData.occupation && formData.organization && 
               (formData.occupation !== 'Other' || formData.occupationOther) && formData.organization;
      case 2:
        return formData.countryOfResidence && formData.dualNationalities && formData.fatfListed && formData.sanctionedCountry;
      case 3:
        return formData.pepStatus && formData.isPEP;
      case 4:
        return formData.soleOwner && formData.nomineeArrangements && formData.fullDisclosure;
      case 5:
        return formData.primarySource && formData.proofProvided && formData.unverifiableSources;
      case 6:
        return formData.transactionPurpose && formData.consistentWithIncome && formData.clarityOfJustification;
      case 7:
        return formData.transactionValueBracket && formData.paymentMethod;
      case 8:
        return formData.transactionFrequency && formData.structuringBehavior;
      case 9:
        return formData.deliveryChannel && formData.thirdPartyReliance && formData.onlineOnlyEngagement;
      case 10:
        return formData.intermediaryUse && formData.powerOfAttorney;
      case 11:
        return formData.previousSAR && formData.regulatoryBreaches && formData.licenseValidity;
      case 12:
        return formData.avoidedDocuments && formData.skippedChecks && formData.uncooperativeBehavior;
      case 13:
        return formData.negativeMedia && formData.courtCases;
      case 14:
        return formData.sanctionsMatch && formData.associatedEntities;
      default:
        return true;
    }
  };

  const handleNext = async () => {
    // NUCLEAR GUARD: Check all blocking conditions
    if (isSubmitting || hasSubmitted || submissionBlocked) {
      console.log('🚫 NEXT BLOCKED BY STATE:', { isSubmitting, hasSubmitted, submissionBlocked });
      return;
    }

    if (currentSection < 14) {
      setCurrentSection(currentSection + 1);
    } else {
      await handleSubmit();
    }
  };

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(1, prev - 1));
  };

  return (
    <FormLayout
      title="Individual Client AML Risk Assessment"
      subtitle="Automated individual risk scoring with real-time calculation"
      backTo="/risk-assessment"
      currentSection={currentSection}
      totalSections={14}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canProceed={canProceed && !isSubmitting && !hasSubmitted && !submissionBlocked}
      isSubmitting={isSubmitting || hasSubmitted || submissionBlocked}
    >
      <div className="relative">
        {renderSection()}
        
        {/* Overall Score Display */}
        <div className="absolute top-4 right-4 bg-white border border-gray-200 rounded-lg p-4 shadow-lg">
          <div className="text-xs text-gray-600 mb-1">Overall Score</div>
          <div className="text-lg font-bold text-red-600">{overallScore.toFixed(2)}</div>
          <div className={`text-xs font-medium ${getRiskCategory(overallScore).color}`}>
            {getRiskCategory(overallScore).label}
          </div>
        </div>
      </div>
    </FormLayout>
  );
};

export default IndividualRiskAssessment;