import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormLayout from '../components/FormLayout';
import FormSection from '../components/FormSection';
import FormField from '../components/FormField';
import FileUpload from '../components/FileUpload';
import { countries, uaeEmirates, occupations, businessSectors, sourceOfFunds, sourceOfIncome } from '../data/countries';
import { useFormContext } from '../context/FormContext';
import { Plus, Minus } from 'lucide-react';

const CRAReport = () => {
  const navigate = useNavigate();
  const { addSubmission } = useFormContext();
  const [currentSection, setCurrentSection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    // Client Information
    clientName: '',
    nationality: '',
    businessProfession: '',
    businessProfessionOther: '',
    industrySector: '',
    industrySectorOther: '',
    geographicalLocation: '',
    companyName: '',
    location: '',
    sourceOfFunds: '',
    sourceOfFundDocumentCollected: '',
    sourceOfWealth: '',
    onboardingMethod: '',
    onboardingLocation: '',
    transactionType: '',
    purchaseSaleDetails: '',
    powerOfAttorney: '',
    powerOfAttorneyName: '',
    powerOfAttorneyRelation: '',
    dateOfAgreement: { day: '', month: '', year: '' },
    address: '',
    purchaseSaleValue: '',
    modeOfPayment: '',
    paymentBreakdown: {
      cash: '',
      bank: '',
      managersChecque: '',
      crypto: ''
    },

    // CDD Checklist
    identityVerificationCompleted: '',
    uboIdentified: '',
    sourceOfFundsVerified: '',
    sourceOfFundsNotes: '',
    sanctionsScreeningCompleted: '',
    sanctionsHit: '',
    sanctionsEvidence: null,
    negativeMediaScreeningCompleted: '',
    negativeMediaHit: '',
    negativeMediaEvidence: null,

    // Risk Mitigation Measures
    enhancedDueDiligence: '',
    additionalDocumentationRequired: '',
    additionalDocumentationNotes: '',
    ongoingMonitoringRequired: '',
    riskScore: '',
    riskRating: '',
    weightage: '',

    // Supporting Documents
    supportingDocuments: null
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Auto-calculate risk rating and weightage based on risk score
  React.useEffect(() => {
    const score = parseFloat(formData.riskScore);
    if (!isNaN(score)) {
      let rating = '';
      let weightage = '';
      
      if (score >= 1 && score < 2) {
        rating = 'Low Risk';
        weightage = 'Monitoring every 2 years';
      } else if (score >= 2 && score < 3) {
        rating = 'Low Medium Risk';
        weightage = 'Monitoring every 1.5 years';
      } else if (score >= 3 && score < 4) {
        rating = 'Medium Risk';
        weightage = 'Monitoring every 1 year';
      } else if (score >= 4 && score < 5) {
        rating = 'Medium High Risk';
        weightage = 'Monitoring every 1 year (EDD required)';
      } else if (score >= 5) {
        rating = 'High Risk';
        weightage = 'Monitoring every 6 months + possible reporting';
      }
      
      setFormData(prev => ({ ...prev, riskRating: rating, weightage: weightage }));
    }
  }, [formData.riskScore]);

  const getCountryRiskLevel = (countryCode: string) => {
    const highRiskCountries = ['KP', 'IR', 'MM']; // North Korea, Iran, Myanmar
    const mediumRiskCountries = ['DZ', 'AO', 'BO', 'BG', 'BF', 'CM', 'CI', 'CD', 'HT', 'KE', 'LA', 'LB', 'MC', 'MZ', 'NA', 'NP', 'NG', 'ZA', 'SS', 'SY', 'VE', 'VN', 'VG', 'YE'];
    
    if (highRiskCountries.includes(countryCode)) return 'HIGH';
    if (mediumRiskCountries.includes(countryCode)) return 'MEDIUM';
    return 'LOW';
  };

  const generateCRAReport = () => {
    const country = countries.find(c => c.code === formData.nationality);
    const countryName = country ? country.name : formData.nationality;
    const riskLevel = getCountryRiskLevel(formData.nationality);
    
    const sourceOfFundStatement = formData.sourceOfFundDocumentCollected === 'No' 
      ? "Bank Statements were not provided and we were unable to confirm and verify if it contains any irregular/regular suspicious transactions/transactions from High Risk Countries/Transactions from any Sanctioned Countries."
      : "";

    const paymentDetails = formData.modeOfPayment === 'Combination' 
      ? `${formData.modeOfPayment} (Cash: AED ${formData.paymentBreakdown.cash || '0'}, Bank Transfer: AED ${formData.paymentBreakdown.bank || '0'}, Manager's Cheque: AED ${formData.paymentBreakdown.managersChecque || '0'}, Crypto: AED ${formData.paymentBreakdown.crypto || '0'})`
      : formData.modeOfPayment;

    return {
      title: "Customer Risk Assessment Report",
      subtitle: "Prepared in line with UAE AML/CFT Regulations",
      clientInfo: {
        clientName: formData.clientName,
        nationality: `${countryName} – ${riskLevel} Risk Flag`,
        companyName: formData.companyName,
        businessProfession: formData.businessProfession === 'Other' ? formData.businessProfessionOther : formData.businessProfession,
        industrySector: formData.industrySector === 'Other' ? formData.industrySectorOther : formData.industrySector,
        transactionType: formData.transactionType,
        transactionValue: `AED ${formData.purchaseSaleValue}`,
        modeOfPayment: paymentDetails,
        dateOfAgreement: formData.dateOfAgreement.day ? `${formData.dateOfAgreement.day}/${formData.dateOfAgreement.month}/${formData.dateOfAgreement.year}` : 'Not specified',
        onboardingMethod: formData.onboardingMethod,
        onboardingLocation: formData.onboardingLocation
      },
      narrative: `The Customer Risk Assessment (CRA) was undertaken for ${formData.clientName}, a national of ${countryName}, in accordance with the Federal Decree-Law No. 20 of 2018 on Anti-Money Laundering and Combating the Financing of Terrorism (AML/CFT) and the Implementing Regulation issued by the UAE Central Bank. The client was onboarded via the ${formData.onboardingMethod} channel at our ${formData.onboardingLocation} office. As part of the onboarding, the client disclosed association with ${formData.companyName} and confirmed their primary line of work as ${formData.businessProfession === 'Other' ? formData.businessProfessionOther : formData.businessProfession}, which falls within the broader ${formData.industrySector === 'Other' ? formData.industrySectorOther : formData.industrySector} industry. The client has entered into a ${formData.transactionType} valued at AED ${formData.purchaseSaleValue}, documented under the agreement dated ${formData.dateOfAgreement.day ? `${formData.dateOfAgreement.day}/${formData.dateOfAgreement.month}/${formData.dateOfAgreement.year}` : 'not specified'}. The transaction has been structured with a payment method of ${paymentDetails}, and in instances where multiple payment channels were used, a breakdown specifying the distribution was reviewed for transparency. These details were carefully verified during the onboarding process, and relevant supporting documentation has been retained in line with the "Know Your Customer" (KYC) obligations imposed by UAE authorities.

From a geographical risk perspective, the nationality and declared operating jurisdictions of the client were carefully assessed against recognized international watchlists, FATF high-risk jurisdictions, and UAE Ministry of Economy guidance. The customer is identified as ${riskLevel} Risk based on nationality, where jurisdictions such as Iran, DPRK, and Myanmar are subject to the highest level of scrutiny, requiring enhanced due diligence measures. ${riskLevel === 'MEDIUM' ? 'As the client is linked to medium-risk countries, ongoing monitoring and additional checks are mandated under local AML/CFT guidance.' : riskLevel === 'HIGH' ? 'Given the high-risk classification, enhanced due diligence measures and intensive monitoring protocols have been implemented.' : 'The low-risk geographical profile allows for standard monitoring procedures.'} In this case, the declared geographical footprint of ${formData.geographicalLocation} and the client's nationality profile were considered to evaluate potential exposure to sanctioned territories, politically exposed environments, or areas of heightened financial crime risk. The outcome of this assessment forms an integral part of the client's overall risk rating.

Industry and profession risks were also evaluated in depth. The client's declared business activity in ${formData.industrySector === 'Other' ? formData.industrySectorOther : formData.industrySector} and specific profession of ${formData.businessProfession === 'Other' ? formData.businessProfessionOther : formData.businessProfession} were reviewed in the context of the UAE's National Risk Assessment, which identifies real estate, precious metals, and other cash-intensive sectors as highly vulnerable to money laundering. Given the client's involvement in a ${formData.transactionType} transaction, particular emphasis was placed on examining whether the transaction value of AED ${formData.purchaseSaleValue} could facilitate potential layering or integration of illicit proceeds. Real estate transactions, for example, are often exploited for parking undeclared funds, while high-value goods trading can obscure the origin of proceeds. Accordingly, the industry exposure was classified in alignment with the sector's inherent risk, with additional controls applied where necessary.

The financial profile of the client was analyzed through the declared source of funds and source of wealth. The client has stated ${formData.sourceOfFunds} as the source of funds and ${formData.sourceOfWealth} as the source of wealth. Supporting documentation was ${formData.sourceOfFundDocumentCollected === 'Yes' ? 'collected and verified' : 'not provided'}. ${sourceOfFundStatement} ${formData.sourceOfFundDocumentCollected === 'Yes' ? 'The documents were reviewed to ensure consistency with declared income streams, ownership records, or contractual obligations, as required under AML/CFT verification standards.' : 'This acknowledgment highlights a potential documentation gap which impacts the strength of verification.'}`,
      
      cddResults: {
        identityVerification: formData.identityVerificationCompleted === 'Yes' ? 'completed successfully' : 'requires additional verification',
        uboIdentification: formData.uboIdentified === 'Yes' ? 'completed and verified' : 'requires further investigation',
        sourceOfFundsVerification: formData.sourceOfFundsVerified === 'Yes' ? 'completed and documented' : 'incomplete or requires additional documentation',
        sanctionsScreening: formData.sanctionsScreeningCompleted === 'Yes' ? 'completed with no adverse findings' : 'pending completion',
        negativeMediaScreening: formData.negativeMediaScreeningCompleted === 'Yes' ? 'completed with no adverse findings' : 'pending completion'
      },
      
      riskAssessment: {
        score: formData.riskScore,
        rating: formData.riskRating,
        weightage: formData.weightage,
        eddRequired: formData.enhancedDueDiligence === 'Yes' ? 'Enhanced Due Diligence measures have been implemented' : formData.enhancedDueDiligence === 'Not Required as Low Risk' ? 'Enhanced Due Diligence is not required due to low risk classification' : 'Enhanced Due Diligence measures are not currently required',
        ongoingMonitoring: formData.ongoingMonitoringRequired === 'Yes' ? 'Ongoing monitoring protocols have been established' : 'Standard monitoring procedures apply'
      },
      
      conclusion: `Following the structured risk-scoring methodology, the client was assigned a score of ${formData.riskScore}/5, translating into the rating of ${formData.riskRating}. This categorization determines the required monitoring frequency: ${formData.weightage}. The client's risk rating reflects a cumulative analysis of geographical exposure, industry type, transaction nature, financial transparency, and delivery channel. In conclusion, based on the due diligence performed, the customer is classified under ${formData.riskRating}. The risks associated with the type of customer, geographical exposure, product and service line, transaction nature, and onboarding channel have been thoroughly evaluated in compliance with UAE AML/CFT regulatory requirements. While certain inherent risks are associated with the customer's industry and geography, these risks are deemed manageable and mitigable through the collection of supporting documents, periodic monitoring, and enhanced due diligence where mandated.`
    };
  };

  const handleSubmit = async () => {
    if (!formData.clientName.trim()) {
      alert('Please enter client name');
      return;
    }

    if (!formData.riskScore) {
      alert('Please enter risk score');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const reportData = generateCRAReport();
      
      const submissionData = {
        type: 'cra' as const,
        clientType: (formData.businessProfession ? 'corporate' : 'individual') as const,
        category: 'Customer Risk Assessment',
        clientName: formData.clientName,
        riskScore: parseFloat(formData.riskScore),
        data: { ...formData, generatedReport: reportData }
      };
      
      await addSubmission(submissionData);
      navigate('/customer-management');
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Failed to submit CRA report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 1:
        return (
          <FormSection 
            title="Section 1 - Client Information" 
            description="Please provide comprehensive client details"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Client Name" required>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => updateFormData('clientName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter client name"
                />
              </FormField>

              <FormField label="Nationality" required>
                <select
                  value={formData.nationality}
                  onChange={(e) => updateFormData('nationality', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Nationality</option>
                  {countries.map(country => {
                    const riskLevel = getCountryRiskLevel(country.code);
                    return (
                      <option key={country.code} value={country.code}>
                        {country.name} {riskLevel === 'HIGH' ? '🔴' : riskLevel === 'MEDIUM' ? '🟠' : '🟢'}
                      </option>
                    );
                  })}
                </select>
              </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Business or Profession" required>
                <select
                  value={formData.businessProfession}
                  onChange={(e) => updateFormData('businessProfession', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Business/Profession</option>
                  {occupations.map(occupation => (
                    <option key={occupation} value={occupation}>{occupation}</option>
                  ))}
                </select>
              </FormField>

              {formData.businessProfession === 'Other' && (
                <FormField label="Specify Other Business/Profession" required>
                  <input
                    type="text"
                    value={formData.businessProfessionOther}
                    onChange={(e) => updateFormData('businessProfessionOther', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter business/profession"
                  />
                </FormField>
              )}

              <FormField label="Industry / Sector" required>
                <select
                  value={formData.industrySector}
                  onChange={(e) => updateFormData('industrySector', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Industry/Sector</option>
                  {businessSectors.map(sector => (
                    <option key={sector} value={sector}>{sector}</option>
                  ))}
                </select>
              </FormField>
            </div>

            {formData.industrySector === 'Other' && (
              <FormField label="Specify Other Industry/Sector" required>
                <input
                  type="text"
                  value={formData.industrySectorOther}
                  onChange={(e) => updateFormData('industrySectorOther', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter industry/sector"
                />
              </FormField>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Geographical Location" required>
                <select
                  value={formData.geographicalLocation}
                  onChange={(e) => updateFormData('geographicalLocation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Geographical Location</option>
                  {countries.map(country => (
                    <option key={country.code} value={country.name}>{country.name}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Company Name" required>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => updateFormData('companyName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter company name"
                />
              </FormField>
            </div>

            <FormField label="Location" required>
              <select
                value={formData.location}
                onChange={(e) => updateFormData('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select Location</option>
                {countries.map(country => (
                  <option key={country.code} value={country.name}>{country.name}</option>
                ))}
              </select>
            </FormField>
          </FormSection>
        );

      case 2:
        return (
          <FormSection 
            title="Section 2 - Financial Information" 
            description="Please provide source of funds and wealth details"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Source of Funds" required>
                <select
                  value={formData.sourceOfFunds}
                  onChange={(e) => updateFormData('sourceOfFunds', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Source of Funds</option>
                  <option value="Salary">Salary</option>
                  <option value="Business Income">Business Income</option>
                  <option value="Sale of Assets">Sale of Assets</option>
                  <option value="Rental Income">Rental Income</option>
                  <option value="Inheritance">Inheritance</option>
                  <option value="Gift">Gift</option>
                  <option value="Loan">Loan</option>
                  <option value="Crypto Proceeds">Crypto Proceeds</option>
                  <option value="Investment Returns">Investment Returns</option>
                  <option value="Pension">Pension</option>
                  <option value="Insurance Payout">Insurance Payout</option>
                </select>
              </FormField>

              <FormField label="Source of Fund Document Collected" required>
                <select
                  value={formData.sourceOfFundDocumentCollected}
                  onChange={(e) => updateFormData('sourceOfFundDocumentCollected', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </FormField>
            </div>

            {formData.sourceOfFundDocumentCollected === 'No' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-800 font-medium">
                  ⚠️ Note: Bank Statements were not provided and we were unable to confirm and verify if it contains any irregular/regular suspicious transactions/transactions from High Risk Countries/Transactions from any Sanctioned Countries.
                </p>
              </div>
            )}

            <FormField label="Source of Wealth" required>
              <select
                value={formData.sourceOfWealth}
                onChange={(e) => updateFormData('sourceOfWealth', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select Source of Wealth</option>
                <option value="Business Ownership">Business Ownership</option>
                <option value="Savings">Savings</option>
                <option value="Investments">Investments</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Inheritance">Inheritance</option>
                <option value="Gift">Gift</option>
                <option value="Professional Practice">Professional Practice</option>
                <option value="Family Wealth">Family Wealth</option>
              </select>
            </FormField>
          </FormSection>
        );

      case 3:
        return (
          <FormSection 
            title="Section 3 - Transaction Details" 
            description="Please provide transaction and onboarding information"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Onboarding Method" required>
                <select
                  value={formData.onboardingMethod}
                  onChange={(e) => updateFormData('onboardingMethod', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Onboarding Method</option>
                  <option value="Face to Face">Face to Face</option>
                  <option value="Non Face to Face">Non Face to Face</option>
                </select>
              </FormField>

              <FormField label="Onboarding Location" required>
                <select
                  value={formData.onboardingLocation}
                  onChange={(e) => updateFormData('onboardingLocation', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Onboarding Location</option>
                  {uaeEmirates.map(emirate => (
                    <option key={emirate} value={emirate}>{emirate}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Transaction Type" required>
                <select
                  value={formData.transactionType}
                  onChange={(e) => updateFormData('transactionType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select Transaction Type</option>
                  <option value="Purchase">Purchase</option>
                  <option value="Sale">Sale</option>
                  <option value="Lease">Lease</option>
                  <option value="Mortgage">Mortgage</option>
                  <option value="Escrow">Escrow</option>
                  <option value="Transfer">Transfer</option>
                  <option value="Investment">Investment</option>
                  <option value="Exchange">Exchange</option>
                </select>
              </FormField>

              <FormField label="Purchase/Sale Value (AED)" required>
                <input
                  type="number"
                  value={formData.purchaseSaleValue}
                  onChange={(e) => updateFormData('purchaseSaleValue', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter value in AED"
                  min="0"
                />
              </FormField>
            </div>

            <FormField label="Purchase/Sale Details" required>
              <textarea
                value={formData.purchaseSaleDetails}
                onChange={(e) => updateFormData('purchaseSaleDetails', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                rows={3}
                placeholder="Enter detailed description of the transaction"
              />
            </FormField>

            <FormField label="Power of Attorney" required>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="powerOfAttorney"
                    value="yes"
                    checked={formData.powerOfAttorney === 'yes'}
                    onChange={(e) => updateFormData('powerOfAttorney', e.target.value)}
                    className="mr-2"
                  />
                  Yes
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="powerOfAttorney"
                    value="no"
                    checked={formData.powerOfAttorney === 'no'}
                    onChange={(e) => updateFormData('powerOfAttorney', e.target.value)}
                    className="mr-2"
                  />
                  No
                </label>
              </div>
            </FormField>

            {formData.powerOfAttorney === 'yes' && (
              <div className="grid md:grid-cols-2 gap-6">
                <FormField label="Power of Attorney Name" required>
                  <input
                    type="text"
                    value={formData.powerOfAttorneyName}
                    onChange={(e) => updateFormData('powerOfAttorneyName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter name"
                  />
                </FormField>

                <FormField label="Relation to UBO" required>
                  <input
                    type="text"
                    value={formData.powerOfAttorneyRelation}
                    onChange={(e) => updateFormData('powerOfAttorneyRelation', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter relationship"
                  />
                </FormField>
              </div>
            )}

            <FormField label="Date of Agreement">
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={formData.dateOfAgreement.day}
                  onChange={(e) => updateFormData('dateOfAgreement', { ...formData.dateOfAgreement, day: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfAgreement.month}
                  onChange={(e) => updateFormData('dateOfAgreement', { ...formData.dateOfAgreement, month: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Month</option>
                  {['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'].map((month, i) => (
                    <option key={i + 1} value={i + 1}>{month}</option>
                  ))}
                </select>
                <select
                  value={formData.dateOfAgreement.year}
                  onChange={(e) => updateFormData('dateOfAgreement', { ...formData.dateOfAgreement, year: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Year</option>
                  {Array.from({ length: 50 }, (_, i) => {
                    const year = new Date().getFullYear() - i;
                    return <option key={year} value={year}>{year}</option>;
                  })}
                </select>
              </div>
            </FormField>

            <FormField label="Address" required>
              <textarea
                value={formData.address}
                onChange={(e) => updateFormData('address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                rows={3}
                placeholder="Enter complete address"
              />
            </FormField>
          </FormSection>
        );

      case 4:
        return (
          <FormSection 
            title="Section 4 - Payment Information" 
            description="Please provide payment method details"
          >
            <FormField label="Mode of Payment" required>
              <select
                value={formData.modeOfPayment}
                onChange={(e) => updateFormData('modeOfPayment', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select Mode of Payment</option>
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
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900">Payment Breakdown</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField label="Cash Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.cash}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, cash: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter cash amount"
                      min="0"
                    />
                  </FormField>
                  <FormField label="Bank Transfer Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.bank}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, bank: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter bank transfer amount"
                      min="0"
                    />
                  </FormField>
                  <FormField label="Manager's Cheque Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.managersChecque}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, managersChecque: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter cheque amount"
                      min="0"
                    />
                  </FormField>
                  <FormField label="Crypto Amount (AED)">
                    <input
                      type="number"
                      value={formData.paymentBreakdown.crypto}
                      onChange={(e) => updateFormData('paymentBreakdown', { ...formData.paymentBreakdown, crypto: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter crypto amount"
                      min="0"
                    />
                  </FormField>
                </div>
              </div>
            )}
          </FormSection>
        );

      case 5:
        return (
          <FormSection 
            title="Section 5 - CDD Checklist" 
            description="Customer Due Diligence verification checklist"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Identity Verification Completed" required>
                <select
                  value={formData.identityVerificationCompleted}
                  onChange={(e) => updateFormData('identityVerificationCompleted', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </FormField>

              <FormField label="UBO Identified" required>
                <select
                  value={formData.uboIdentified}
                  onChange={(e) => updateFormData('uboIdentified', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </FormField>
            </div>

            <FormField label="Source of Funds Verified" required>
              <select
                value={formData.sourceOfFundsVerified}
                onChange={(e) => updateFormData('sourceOfFundsVerified', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </FormField>

            {formData.sourceOfFundsVerified === 'No' && (
              <FormField label="Notes (Source of Funds Verification)" required>
                <textarea
                  value={formData.sourceOfFundsNotes}
                  onChange={(e) => updateFormData('sourceOfFundsNotes', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  rows={3}
                  placeholder="Enter notes about source of funds verification"
                />
              </FormField>
            )}

            <FormField label="Sanctions & Watchlist Screening Completed" required>
              <select
                value={formData.sanctionsScreeningCompleted}
                onChange={(e) => updateFormData('sanctionsScreeningCompleted', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </FormField>

            {formData.sanctionsScreeningCompleted === 'Yes' && (
              <>
                <FormField label="Any Hit?" required>
                  <select
                    value={formData.sanctionsHit}
                    onChange={(e) => updateFormData('sanctionsHit', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </FormField>

                {formData.sanctionsHit === 'Yes' && (
                  <FileUpload 
                    label="Upload Sanctions Evidence" 
                    accept="image/*,.pdf"
                    required
                    onChange={(files) => updateFormData('sanctionsEvidence', files[0])}
                  />
                )}
              </>
            )}

            <FormField label="Negative Media Screening Completed" required>
              <select
                value={formData.negativeMediaScreeningCompleted}
                onChange={(e) => updateFormData('negativeMediaScreeningCompleted', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </FormField>

            {formData.negativeMediaScreeningCompleted === 'Yes' && (
              <>
                <FormField label="Any Hit?" required>
                  <select
                    value={formData.negativeMediaHit}
                    onChange={(e) => updateFormData('negativeMediaHit', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </FormField>

                {formData.negativeMediaHit === 'Yes' && (
                  <FileUpload 
                    label="Upload Negative Media Evidence" 
                    accept="image/*,.pdf"
                    required
                    onChange={(files) => updateFormData('negativeMediaEvidence', files[0])}
                  />
                )}
              </>
            )}
          </FormSection>
        );

      case 6:
        return (
          <FormSection 
            title="Section 6 - Risk Mitigation Measures" 
            description="Please complete the risk assessment and mitigation measures"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <FormField label="Enhanced Due Diligence (EDD)" required>
                <select
                  value={formData.enhancedDueDiligence}
                  onChange={(e) => updateFormData('enhancedDueDiligence', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="Not Required as Low Risk">Not Required as Low Risk</option>
                </select>
              </FormField>

              <FormField label="Additional Documentation Required" required>
                <select
                  value={formData.additionalDocumentationRequired}
                  onChange={(e) => updateFormData('additionalDocumentationRequired', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </FormField>
            </div>

            {formData.additionalDocumentationRequired === 'Yes' && (
              <FormField label="Additional Documentation Notes" required>
                <textarea
                  value={formData.additionalDocumentationNotes}
                  onChange={(e) => updateFormData('additionalDocumentationNotes', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  rows={3}
                  placeholder="Enter notes about additional documentation required"
                />
              </FormField>
            )}

            <FormField label="Ongoing Monitoring Required" required>
              <select
                value={formData.ongoingMonitoringRequired}
                onChange={(e) => updateFormData('ongoingMonitoringRequired', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </FormField>

            <div className="grid md:grid-cols-3 gap-6">
              <FormField label="Risk Score (1-5)" required>
                <input
                  type="number"
                  value={formData.riskScore}
                  onChange={(e) => updateFormData('riskScore', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter risk score"
                  min="1"
                  max="5"
                  step="0.01"
                />
              </FormField>

              <FormField label="Risk Rating">
                <input
                  type="text"
                  value={formData.riskRating}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  placeholder="Auto-filled from score"
                />
              </FormField>

              <FormField label="Monitoring Frequency">
                <input
                  type="text"
                  value={formData.weightage}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                  placeholder="Auto-filled from rating"
                />
              </FormField>
            </div>

            <FileUpload 
              label="Upload Supporting Documents" 
              accept="image/*,.pdf"
              multiple
              onChange={(files) => updateFormData('supportingDocuments', files)}
            />
          </FormSection>
        );

      default:
        return null;
    }
  };

  const handleNext = () => {
    if (currentSection === 6) {
      handleSubmit();
    } else {
      setCurrentSection(prev => Math.min(prev + 1, 6));
    }
  };

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(prev - 1, 1));
  };

  const canProceed = () => {
    if (currentSection === 6) {
      return formData.clientName.trim() !== '' && 
             formData.riskScore !== '' &&
             !isSubmitting;
    }
    return true;
  };

  return (
    <FormLayout
      title="Customer Risk Assessment (CRA) Report"
      subtitle="Complete all sections to generate your CRA report"
      backTo="/"
      currentSection={currentSection}
      totalSections={6}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canProceed={canProceed()}
      isSubmitting={isSubmitting}
    >
      {renderSection()}
    </FormLayout>
  );
};

export default CRAReport;