import React from 'react';
import { X, Download, Eye, FileText, Image, Printer } from 'lucide-react';
import { FormSubmission } from '../context/FormContext';
import { countries } from '../data/countries';
import { isFile, getFileIcon, formatFileSize, downloadFile, openFileInNewTab } from '../utils/fileUtils';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface FormViewerProps {
  submission: FormSubmission;
  onClose: () => void;
}

const FormViewer: React.FC<FormViewerProps> = ({ submission, onClose }) => {
  const printableRef = React.useRef<HTMLDivElement>(null);

  const formatFieldValue = (value: any): React.ReactNode => {
    if (value === null || value === undefined || value === '') {
      return <span className="text-gray-400 italic">Not provided</span>;
    }
    
    if (typeof value === 'boolean') {
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'Yes' : 'No'}
        </span>
      );
    }
    
    if (isFile(value)) {
      const icon = getFileIcon(value);
      return (
        <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
          <div className="text-2xl">{icon}</div>
          <div className="flex-1">
            <div className="font-semibold text-blue-900">{value.name}</div>
            <div className="text-sm text-blue-600">{formatFileSize(value.size)}</div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => openFileInNewTab(value)}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              title="View File"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              onClick={() => downloadFile(value)}
              className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              title="Download File"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      );
    }
    
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return <span className="text-gray-400 italic">No items</span>;
      }
      
      return (
        <div className="space-y-3">
          {value.map((item, index) => (
            <div key={index} className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200">
              <div className="font-semibold text-emerald-900 mb-2">Item {index + 1}</div>
              <div className="space-y-2">
                {formatFieldValue(item)}
              </div>
            </div>
          ))}
        </div>
      );
    }
    
    if (typeof value === 'object') {
      // Handle date objects
      if (value.day && value.month && value.year) {
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                       'July', 'August', 'September', 'October', 'November', 'December'];
        const monthName = months[parseInt(value.month) - 1] || value.month;
        return (
          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full font-medium">
            {value.day} {monthName} {value.year}
          </span>
        );
      }
      
      return (
        <div className="space-y-2">
          {Object.entries(value)
            .filter(([_, v]) => v !== null && v !== undefined && v !== '')
            .map(([k, v]) => (
              <div key={k} className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-purple-900 capitalize">
                    {k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                  </span>
                  <div className="ml-3 flex-1 text-right">
                    {formatFieldValue(v)}
                  </div>
                </div>
              </div>
            ))}
        </div>
      );
    }
    
    // Check if it's a country code
    const country = countries.find(c => c.code === value);
    if (country) {
      return (
        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
          {country.name}
        </span>
      );
    }
    
    return <span className="text-gray-800 font-medium">{String(value)}</span>;
  };

  const formatFieldLabel = (key: string): string => {
    return key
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
  };

  const getRiskCategory = (score: number) => {
    if (score <= 2.5) return { label: 'Low Risk', color: 'bg-green-100 text-green-800 border-green-200' };
    if (score <= 3.5) return { label: 'Medium Risk', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
    return { label: 'High Risk', color: 'bg-red-100 text-red-800 border-red-200' };
  };

  const renderFormData = (data: any) => {
    const sections: { [key: string]: { fields: any[], type: 'table' | 'list' | 'grid', color: string, icon: string, description: string } } = {};
    
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'completed') return;
      
      let sectionName = '📋 GENERAL INFORMATION';
      let sectionType: 'table' | 'list' | 'grid' = 'table';
      let sectionColor = 'from-slate-700 via-gray-700 to-zinc-700';
      let sectionIcon = '📋';
      let sectionDescription = 'General form information and miscellaneous data';
      
      if (key.includes('name') || key.includes('Name') || key.includes('id') || key.includes('Id') || key.includes('passport') || key.includes('emirates') || key.includes('entity') || key.includes('company')) {
        sectionName = '👤 PERSONAL & ENTITY IDENTIFICATION';
        sectionColor = 'from-blue-700 via-indigo-700 to-purple-700';
        sectionIcon = '👤';
        sectionDescription = 'Personal details, entity information, and identification documents';
      } else if (key.includes('address') || key.includes('phone') || key.includes('email') || key.includes('country') || key.includes('emirate') || key.includes('residency')) {
        sectionName = '📞 CONTACT & LOCATION DETAILS';
        sectionColor = 'from-emerald-700 via-teal-700 to-cyan-700';
        sectionIcon = '📞';
        sectionDescription = 'Contact information, addresses, and geographical details';
      } else if (key.includes('occupation') || key.includes('business') || key.includes('sector') || key.includes('employment')) {
        sectionName = '💼 BUSINESS & EMPLOYMENT PROFILE';
        sectionColor = 'from-orange-700 via-red-700 to-rose-700';
        sectionIcon = '💼';
        sectionDescription = 'Professional background, employment details, and business activities';
      } else if (key.includes('transaction') || key.includes('value') || key.includes('payment') || key.includes('purchase') || key.includes('property') || key.includes('asset')) {
        sectionName = '💰 TRANSACTION & ASSET INFORMATION';
        sectionColor = 'from-violet-700 via-purple-700 to-fuchsia-700';
        sectionIcon = '💰';
        sectionDescription = 'Transaction details, asset values, and purchase information';
      } else if (key.includes('source') || key.includes('funds') || key.includes('wealth')) {
        sectionName = '💎 SOURCE OF FUNDS & WEALTH';
        sectionColor = 'from-green-700 via-emerald-700 to-teal-700';
        sectionIcon = '💎';
        sectionDescription = 'Financial sources, wealth origins, and funding documentation';
      } else if (key.includes('pep') || key.includes('PEP') || key.includes('political')) {
        sectionName = '🏛️ POLITICALLY EXPOSED PERSON (PEP) STATUS';
        sectionColor = 'from-red-700 via-orange-700 to-amber-700';
        sectionIcon = '🏛️';
        sectionDescription = 'Political exposure assessment and related risk factors';
      } else if (key.includes('risk') || key.includes('score') || key.includes('assessment')) {
        sectionName = '⚠️ RISK ASSESSMENT & SCORING';
        sectionColor = 'from-red-800 via-rose-700 to-pink-700';
        sectionIcon = '⚠️';
        sectionDescription = 'Risk evaluation, scoring methodology, and assessment results';
      } else if (key.includes('ubo') || key.includes('UBO') || key.includes('beneficial') || key.includes('ownership')) {
        sectionName = '🏢 ULTIMATE BENEFICIAL OWNERSHIP (UBO)';
        sectionColor = 'from-sky-700 via-blue-700 to-indigo-700';
        sectionIcon = '🏢';
        sectionDescription = 'Ownership structure, beneficial owners, and control mechanisms';
      } else if (key.includes('intermediary') || key.includes('broker') || key.includes('agent')) {
        sectionName = '🤝 INTERMEDIARY & THIRD PARTY SERVICES';
        sectionColor = 'from-indigo-700 via-violet-700 to-purple-700';
        sectionIcon = '🤝';
        sectionDescription = 'Third-party intermediaries, agents, and service providers';
      } else if (key.includes('document') || key.includes('upload') || key.includes('file') || key.includes('license') || key.includes('passport') || key.includes('signature')) {
        sectionName = '📄 SUPPORTING DOCUMENTS & ATTACHMENTS';
        sectionType = 'grid';
        sectionColor = 'from-slate-700 via-gray-700 to-stone-700';
        sectionIcon = '📄';
        sectionDescription = 'Document uploads, attachments, and supporting evidence';
      } else if (key.includes('director') || key.includes('signatory') || key.includes('manager')) {
        sectionName = '👥 MANAGEMENT & SIGNATORY DETAILS';
        sectionColor = 'from-yellow-700 via-amber-700 to-orange-700';
        sectionIcon = '👥';
        sectionDescription = 'Management structure, directors, and authorized signatories';
      } else if (key.includes('frequency') || key.includes('annual') || key.includes('threshold')) {
        sectionName = '📊 TRANSACTION PATTERNS & FREQUENCY';
        sectionColor = 'from-lime-700 via-green-700 to-emerald-700';
        sectionIcon = '📊';
        sectionDescription = 'Transaction frequency, patterns, and expected volumes';
      } else if (key.includes('tax') || key.includes('residency') || key.includes('compliance')) {
        sectionName = '⚖️ REGULATORY & TAX COMPLIANCE';
        sectionColor = 'from-cyan-700 via-sky-700 to-blue-700';
        sectionIcon = '⚖️';
        sectionDescription = 'Tax obligations, regulatory compliance, and jurisdictional requirements';
      } else if (key.includes('customer') || key.includes('client') || key.includes('nationality') || key.includes('geographic')) {
        sectionName = '🌍 CUSTOMER PROFILE & GEOGRAPHIC RISK';
        sectionColor = 'from-rose-700 via-pink-700 to-fuchsia-700';
        sectionIcon = '🌍';
        sectionDescription = 'Customer profiling, geographic risk assessment, and jurisdictional analysis';
      } else if (key.includes('delivery') || key.includes('channel') || key.includes('method') || key.includes('onboarding')) {
        sectionName = '🚀 DELIVERY CHANNEL & ONBOARDING';
        sectionColor = 'from-teal-700 via-cyan-700 to-sky-700';
        sectionIcon = '🚀';
        sectionDescription = 'Service delivery methods, onboarding channels, and customer interaction';
      } else if (key.includes('product') || key.includes('service') || key.includes('complexity')) {
        sectionName = '🎯 PRODUCT & SERVICE RISK PROFILE';
        sectionColor = 'from-indigo-700 via-blue-700 to-violet-700';
        sectionIcon = '🎯';
        sectionDescription = 'Product complexity, service risk assessment, and offering analysis';
      }
      
      if (!sections[sectionName]) {
        sections[sectionName] = { fields: [], type: sectionType, color: sectionColor, icon: sectionIcon, description: sectionDescription };
      }
      sections[sectionName].fields.push({ key, value, label: formatFieldLabel(key) });
    });

    return Object.entries(sections).map(([sectionName, { fields, type, color, icon, description }]) => (
      <div key={sectionName} className="mb-10 bg-white rounded-3xl shadow-2xl border-2 border-gray-200 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
        <div className={`bg-gradient-to-br ${color} px-8 py-6 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white bg-opacity-10 rounded-full -mr-20 -mt-20 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white bg-opacity-5 rounded-full -ml-16 -mb-16"></div>
          <div className="absolute top-1/2 right-10 w-24 h-24 bg-white bg-opacity-5 rounded-full transform -translate-y-1/2"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-4">
              <div className="text-4xl animate-bounce">{icon}</div>
              <div className="flex-1">
                <div className="h-1.5 w-32 bg-white rounded-full mb-3 shadow-lg"></div>
                <h3 className="text-2xl font-bold text-white tracking-wider uppercase drop-shadow-2xl leading-tight">
                  {sectionName}
                </h3>
              </div>
            </div>
            <p className="text-white text-opacity-90 text-sm font-medium leading-relaxed drop-shadow-lg max-w-2xl">
              {description}
            </p>
          </div>
        </div>
        
        {type === 'grid' ? (
          <div className="p-10 bg-gradient-to-br from-gray-50 via-white to-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {fields.map(({ key, value, label }) => (
                <div key={key} className="space-y-6 p-6 bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:shadow-xl hover:border-gray-300 transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex items-center space-x-3 pb-4 border-b-2 border-gradient-to-r from-blue-400 to-purple-400">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                    <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
                      {label}
                    </h4>
                  </div>
                  <div className="pt-2">{formatFieldValue(value)}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto bg-gradient-to-br from-gray-50 via-white to-slate-50">
            <div className="space-y-2 p-4">
                {fields.map(({ key, value, label }, index) => (
                  <div key={key} className="border-b border-gray-200 py-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-1">
                        <div className="font-semibold text-gray-800 text-sm">
                          {label}
                        </div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-gray-700 text-sm">
                        {formatFieldValue(value)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    ));
  };

  const handleExportPDF = async () => {
    if (!printableRef.current) return;
    
    try {
      const canvas = await html2canvas(printableRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: 0,
        windowWidth: 1200,
        windowHeight: 1600
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 0;

      // First page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      // Add additional pages if content is longer
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      pdf.save(`${submission.type}-${submission.clientName}-${submission.id}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const handleExportImage = async () => {
    if (!printableRef.current) return;
    
    try {
      const canvas = await html2canvas(printableRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scrollX: 0,
        scrollY: 0,
        windowWidth: 1200,
        windowHeight: 1600
      });
      
      const link = document.createElement('a');
      link.download = `${submission.type}-${submission.clientName}-${submission.id}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Failed to generate image. Please try again.');
    }
  };

  const handleExportWord = async () => {
    try {
      const { Document, Packer, Paragraph, TextRun, HeadingLevel } = await import('docx');
      
      // Helper function to convert form data to paragraphs
      const createParagraphsFromData = (data: any, level = 0): Paragraph[] => {
        const paragraphs: Paragraph[] = [];
        
        Object.entries(data).forEach(([key, value]) => {
          if (key === 'completed') return;
          
          const label = formatFieldLabel(key);
          const formattedValue = typeof value === 'object' && value !== null 
            ? (Array.isArray(value) ? value.join(', ') : JSON.stringify(value, null, 2))
            : String(value || 'Not provided');
          
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: `${label}: `,
                  bold: true,
                }),
                new TextRun({
                  text: formattedValue,
                }),
              ],
              spacing: { after: 200 }
            })
          );
        });
        
        return paragraphs;
      };
      
      const doc = new Document({
        sections: [{
          properties: {
            page: {
              size: {
                orientation: 'portrait',
                width: 11906, // A4 width in twips
                height: 16838, // A4 height in twips
              },
              margin: {
                top: 1440,
                right: 1440,
                bottom: 1440,
                left: 1440,
              },
            },
          },
          children: [
            new Paragraph({
              text: `${submission.type.toUpperCase()} Form - ${submission.clientName}`,
              heading: HeadingLevel.TITLE,
              spacing: { after: 400 }
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `Submission ID: ${submission.id}`,
                  bold: true,
                }),
              ],
              spacing: { after: 200 }
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `Date: ${new Date(submission.submittedAt).toLocaleDateString()}`,
                  bold: true,
                }),
              ],
              spacing: { after: 200 }
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `Category: ${submission.category}`,
                  bold: true,
                }),
              ],
              spacing: { after: 400 }
            }),
            ...createParagraphsFromData(submission.data)
          ],
        }],
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${submission.type}-${submission.clientName}-${submission.id}.docx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating Word document:', error);
      alert('Failed to generate Word document. Please try again.');
    }
  };

  const handleExportWordOld = async () => {
    try {
      const { Document, Packer, Paragraph, TextRun, HeadingLevel } = await import('docx');
      
      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              text: `${submission.type.toUpperCase()} Form - ${submission.clientName}`,
              heading: HeadingLevel.TITLE,
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `Submission ID: ${submission.id}`,
                  bold: true,
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `Date: ${new Date(submission.submittedAt).toLocaleDateString()}`,
                  bold: true,
                }),
              ],
            }),
            new Paragraph({ text: "" }), // Empty line
            ...Object.entries(submission.data).map(([key, value]) => 
              new Paragraph({
                children: [
                  new TextRun({
                    text: `${formatFieldLabel(key)}: `,
                    bold: true,
                  }),
                  new TextRun({
                    text: typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value),
                  }),
                ],
              })
            ),
          ],
        }],
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${submission.type}-${submission.clientName}-${submission.id}.docx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating Word document:', error);
      alert('Failed to generate Word document. Please try again.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">
              {submission.type.toUpperCase()} Form Details
            </h3>
            <p className="text-gray-600">
              {submission.category} - {submission.clientType === 'individual' ? 'Individual' : 'Corporate'} Client
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Submitted: {new Date(submission.submittedAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </button>
            <button
              onClick={handleExportImage}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Image className="h-4 w-4 mr-2" />
              PNG
            </button>
            <button
              onClick={handleExportPDF}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <FileText className="h-4 w-4 mr-2" />
              PDF
            </button>
            <button
              onClick={handleExportWord}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <FileText className="h-4 w-4 mr-2" />
              Word
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div ref={printableRef} className="printable-content p-6" style={{ backgroundColor: 'white', minHeight: '100%' }}>
          {/* Client Info Header */}
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 mb-8">
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {submission.type.toUpperCase()} FORM DETAILS
              </h1>
              <p className="text-lg text-gray-600">
                {submission.category} - {submission.clientType === 'individual' ? 'Individual' : 'Corporate'} Client
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-gray-800 mb-2 uppercase tracking-wide">Client Name</h4>
                <p className="text-lg font-semibold text-gray-800">{submission.clientName}</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2 uppercase tracking-wide">Document ID</h4>
                <p className="text-sm font-mono text-gray-600">{submission.id}</p>
              </div>
              {submission.riskScore && (
                <div>
                  <h4 className="font-bold text-gray-800 mb-2 uppercase tracking-wide">Risk Assessment</h4>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-gray-800">{submission.riskScore.toFixed(1)}/5.0</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold border ${getRiskCategory(submission.riskScore).color}`}>
                      {getRiskCategory(submission.riskScore).label}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form Data */}
          {renderFormData(submission.data)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormViewer;