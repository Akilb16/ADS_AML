import React from 'react';
import { FormSubmission } from '../context/FormContext';
import { countries } from '../data/countries';

interface PrintableFormProps {
  submission: FormSubmission;
}

const PrintableForm: React.FC<PrintableFormProps> = ({ submission }) => {
  const formatFieldValue = (value: any): string => {
    if (value === null || value === undefined || value === '') {
      return 'Not provided';
    }
    
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    
    if (typeof value === 'object') {
      if (Array.isArray(value)) {
        return value.length > 0 ? value.join(', ') : 'Not provided';
      }
      // Handle date objects
      if (value.day && value.month && value.year) {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        const monthName = months[parseInt(value.month) - 1] || value.month;
        return `${value.day} ${monthName} ${value.year}`;
      }
      // Handle other objects with readable formatting
      return Object.entries(value)
        .filter(([_, v]) => v !== null && v !== undefined && v !== '')
        .map(([k, v]) => `${k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}: ${v}`)
        .join(', ') || 'Not provided';
    }
    
    // Check if it's a country code
    const country = countries.find(c => c.code === value);
    if (country) {
      return country.name;
    }
    
    return String(value);
  };

  const formatFieldLabel = (key: string): string => {
    // Convert camelCase to readable format
    const formatted = key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace(/Id/g, 'ID')
      .replace(/Kyc/g, 'KYC')
      .replace(/Ubo/g, 'UBO')
      .replace(/Pep/g, 'PEP')
      .replace(/Aml/g, 'AML')
      .replace(/Sof/g, 'Source of Funds')
      .replace(/Moa/g, 'MOA')
      .replace(/Aoa/g, 'AOA');
    
    return formatted;
  };
  const getRiskCategory = (score: number) => {
    if (score <= 2.5) return { label: 'Low Risk', color: '#22c55e' };
    if (score <= 3.5) return { label: 'Medium Risk', color: '#f59e0b' };
    return { label: 'High Risk', color: '#ef4444' };
  };

  const renderFormData = (data: any) => {
    const formalSections: { [key: string]: { fields: any[], type: 'table' | 'list' | 'grid' } } = {};
    
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'completed') return;
      
      let sectionName = 'GENERAL INFORMATION';
      let sectionType: 'table' | 'list' | 'grid' = 'table';
      
      if (key.includes('name') || key.includes('Name') || key.includes('id') || key.includes('Id') || key.includes('passport') || key.includes('emirates') || key.includes('entity') || key.includes('company')) {
        sectionName = 'PERSONAL/ENTITY IDENTIFICATION';
      } else if (key.includes('address') || key.includes('phone') || key.includes('email') || key.includes('country') || key.includes('emirate') || key.includes('residency')) {
        sectionName = 'CONTACT INFORMATION';
      } else if (key.includes('occupation') || key.includes('business') || key.includes('sector') || key.includes('employment')) {
        sectionName = 'BUSINESS/EMPLOYMENT DETAILS';
      } else if (key.includes('transaction') || key.includes('value') || key.includes('payment') || key.includes('purchase') || key.includes('property') || key.includes('asset')) {
        sectionName = 'TRANSACTION DETAILS';
      } else if (key.includes('source') || key.includes('funds') || key.includes('wealth')) {
        sectionName = 'SOURCE OF FUNDS';
      } else if (key.includes('pep') || key.includes('PEP') || key.includes('political')) {
        sectionName = 'PEP INFORMATION';
      } else if (key.includes('risk') || key.includes('score') || key.includes('assessment')) {
        sectionName = 'RISK ASSESSMENT';
      } else if (key.includes('ubo') || key.includes('UBO') || key.includes('beneficial') || key.includes('ownership')) {
        sectionName = 'BENEFICIAL OWNERSHIP';
      } else if (key.includes('intermediary') || key.includes('broker') || key.includes('agent')) {
        sectionName = 'INTERMEDIARY INFORMATION';
      } else if (key.includes('document') || key.includes('upload') || key.includes('file') || key.includes('license') || key.includes('passport') || key.includes('signature')) {
        sectionName = 'SUPPORTING DOCUMENTS';
      } else if (key.includes('director') || key.includes('signatory') || key.includes('manager')) {
        sectionName = 'MANAGEMENT INFORMATION';
      } else if (key.includes('frequency') || key.includes('annual') || key.includes('threshold')) {
        sectionName = 'TRANSACTION PATTERNS';
      } else if (key.includes('tax') || key.includes('residency') || key.includes('compliance')) {
        sectionName = 'REGULATORY & COMPLIANCE';
      }
      
      if (!formalSections[sectionName]) {
        formalSections[sectionName] = { fields: [], type: sectionType };
      }
      formalSections[sectionName].fields.push({ key, value, label: formatFieldLabel(key) });
    });

    return Object.entries(formalSections).map(([sectionName, { fields }]) => (
      <div key={sectionName} style={{ marginBottom: '30px', pageBreakInside: 'avoid' }}>
        <div style={{ 
          backgroundColor: '#0d9488', 
          color: 'white', 
          padding: '12px 16px', 
          marginBottom: '16px',
          fontWeight: 'bold',
          fontSize: '16px',
          letterSpacing: '1px'
        }}>
          {sectionName}
        </div>
        
        {/* Formal Table Structure */}
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          border: '2px solid #374151',
          backgroundColor: 'white'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f3f4f6' }}>
              <th style={{ 
                border: '1px solid #374151', 
                padding: '12px', 
                textAlign: 'left',
                fontWeight: 'bold',
                fontSize: '14px',
                width: '30%'
              }}>
                FIELD
              </th>
              <th style={{ 
                border: '1px solid #374151', 
                padding: '12px', 
                textAlign: 'left',
                fontWeight: 'bold',
                fontSize: '14px',
                width: '70%'
              }}>
                VALUE
              </th>
            </tr>
          </thead>
          <tbody>
            {fields.map(({ key, value, label }, index) => (
              <tr key={key} style={{ 
                backgroundColor: index % 2 === 0 ? 'white' : '#f9fafb'
              }}>
                <td style={{ 
                  border: '1px solid #374151', 
                  padding: '12px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '13px',
                  verticalAlign: 'top'
                }}>
                  {label}
                </td>
                <td style={{ 
                  border: '1px solid #374151', 
                  padding: '12px',
                  color: '#6b7280',
                  fontSize: '13px',
                  verticalAlign: 'top'
                }}>
                  {formatFieldValue(value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ));
  };

  return (
    <div style={{ 
      fontFamily: 'Inter, Arial, sans-serif', 
      backgroundColor: 'white',
      padding: '40px',
      color: '#333',
      lineHeight: '1.5'
    }}>
      {/* Formal Header */}
      <div style={{
        textAlign: 'center', 
        marginBottom: '30px',
        border: '3px solid #0d9488',
        padding: '30px',
        backgroundColor: '#f8fafc'
      }}>
        <img 
          src="/ADS main logo.png" 
          alt="ADS Management Logo" 
         style={{ height: '40px', marginBottom: '15px' }}
        />
        <h1 style={{ 
          margin: '0 0 20px 0', 
          color: '#0d9488',
         fontSize: '20px',
          fontWeight: 'bold',
          letterSpacing: '1px'
        }}>
          {submission.type === 'kyc' ? 'KNOW YOUR CUSTOMER (KYC) FORM' : 'AML RISK ASSESSMENT REPORT'}
        </h1>
        
        {/* Client Information Table */}
        <table style={{ 
          width: '100%', 
          maxWidth: '600px',
          margin: '20px auto',
          borderCollapse: 'collapse',
          border: '2px solid #374151'
        }}>
          <tbody>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb',
                width: '40%'
              }}>
                CLIENT NAME
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white'
              }}>
                {submission.clientName}
              </td>
            </tr>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb'
              }}>
                SUBMISSION DATE
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white'
              }}>
                {new Date(submission.submittedAt).toLocaleDateString()}
              </td>
            </tr>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb'
              }}>
                DOCUMENT ID
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white'
              }}>
                {submission.id}
              </td>
            </tr>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb'
              }}>
                CATEGORY
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white'
              }}>
                {submission.category} - {submission.clientType === 'individual' ? 'Individual' : 'Corporate'} Client
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Risk Score (if available) */}
      {submission.riskScore && (
        <div style={{ 
          backgroundColor: submission.riskScore <= 2.5 ? '#f0fdf4' : submission.riskScore <= 3.5 ? '#fffbeb' : '#fef2f2',
          border: `4px solid ${getRiskCategory(submission.riskScore).color}`,
          padding: '20px', 
          textAlign: 'center', 
          margin: '30px 0',
          borderRadius: '8px',
          pageBreakInside: 'avoid'
        }}>
          <h3 style={{ 
            margin: '0 0 15px 0', 
            fontSize: '20px',
            fontWeight: 'bold',
            letterSpacing: '1px'
          }}>
            RISK ASSESSMENT RESULT
          </h3>
          <div style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            margin: '15px 0',
            color: getRiskCategory(submission.riskScore).color
          }}>
            Score: {submission.riskScore.toFixed(2)}/5.0
          </div>
          <div style={{ 
            fontSize: '20px', 
            fontWeight: '600',
            color: getRiskCategory(submission.riskScore).color
          }}>
            {getRiskCategory(submission.riskScore).label}
          </div>
        </div>
      )}

      {/* Form Data */}
      {renderFormData(submission.data)}

      {/* Document Certification */}
      <div style={{ 
        marginTop: '40px',
        marginBottom: '30px', 
        pageBreakInside: 'avoid',
        border: '3px solid #0d9488',
        padding: '20px',
        backgroundColor: '#f8fafc'
      }}>
        <div style={{ 
          backgroundColor: '#0d9488', 
          color: 'white', 
          padding: '12px 16px', 
          marginBottom: '16px',
          fontWeight: 'bold',
          fontSize: '16px',
          textAlign: 'center',
          letterSpacing: '1px'
        }}>
          DOCUMENT CERTIFICATION
        </div>
        
        <table style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          border: '2px solid #374151',
          backgroundColor: 'white'
        }}>
          <tbody>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb',
                width: '30%'
              }}>
                GENERATED ON
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white'
              }}>
                {new Date().toLocaleString()}
              </td>
            </tr>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb'
              }}>
                DOCUMENT TYPE
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white'
              }}>
                {submission.type === 'kyc' ? 'KYC Compliance Form' : 'AML Risk Assessment Report'}
              </td>
            </tr>
            <tr>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px', 
                fontWeight: 'bold',
                backgroundColor: '#e5e7eb'
              }}>
                COMPLIANCE STATUS
              </td>
              <td style={{ 
                border: '1px solid #374151', 
                padding: '10px',
                backgroundColor: 'white',
                color: '#059669',
                fontWeight: 'bold'
              }}>
                UAE AML/CFT COMPLIANT
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{ 
        marginTop: '50px', 
        textAlign: 'center', 
        fontSize: '12px', 
        color: '#6b7280', 
        borderTop: '3px solid #0d9488', 
        paddingTop: '20px',
        pageBreakInside: 'avoid'
      }}>
        <p style={{ margin: '5px 0', fontWeight: 'bold' }}>© 2025 ADS Management Tax Consultancy LLC. All rights reserved.</p>
        <p style={{ margin: '5px 0' }}>Professional Compliance Solutions | UAE AML/CFT Regulations | FATF Standards</p>
        <p style={{ margin: '5px 0' }}>This document contains confidential information and is intended solely for authorized personnel.</p>
      </div>
    </div>
  );
};

export default PrintableForm;