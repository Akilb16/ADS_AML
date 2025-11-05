import React, { useRef } from 'react';
import { Download, Printer, FileImage, FileText, X, BarChart3, Eye, ExternalLink } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';
import { FormSubmission } from '../context/FormContext';
import { countries } from '../data/countries';

interface CRAReportViewerProps {
  submission: FormSubmission;
  onClose: () => void;
}

const CRAReportViewer: React.FC<CRAReportViewerProps> = ({ submission, onClose }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  const downloadAsPDF = async () => {
    if (!contentRef.current) return;

    try {
      const reportData = submission.data.generatedReport;
      
      // Create a complete HTML document for PDF generation
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>CRA Report - ${submission.clientName}</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
          <style>
            @page {
              size: A4;
              margin: 15mm;
            }
            body {
              font-family: 'Inter', Arial, sans-serif;
              margin: 0;
              padding: 0;
              background: white;
              color: #333;
              line-height: 1.6;
              font-size: 11px;
            }
            .report-container {
              max-width: 180mm;
              margin: 0 auto;
              padding: 0;
            }
            .header {
              text-align: center;
              margin-bottom: 25px;
              border-bottom: 3px solid #7c3aed;
              padding-bottom: 20px;
              page-break-after: avoid;
            }
            .title {
              font-size: 22px;
              font-weight: bold;
              color: #1f2937;
              margin: 0 0 8px 0;
              line-height: 1.3;
            }
            .subtitle {
              font-size: 14px;
              color: #7c3aed;
              font-weight: 500;
              margin: 0 0 12px 0;
            }
            .report-id {
              font-size: 10px;
              color: #6b7280;
              margin: 8px 0;
            }
            .info-table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
              border: 2px solid #374151;
              font-size: 11px;
              page-break-inside: avoid;
            }
            .info-table th,
            .info-table td {
              border: 1px solid #374151;
              padding: 8px 10px;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
              hyphens: auto;
            }
            .info-table th {
              background: #f3f4f6;
              font-weight: bold;
              width: 30%;
              font-size: 10px;
            }
            .info-table td {
              font-size: 11px;
              line-height: 1.4;
            }
            .section-title {
              background: #7c3aed;
              color: white;
              padding: 10px 15px;
              margin: 25px 0 15px 0;
              font-weight: bold;
              font-size: 14px;
              page-break-after: avoid;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .risk-box {
              background: #f8fafc;
              border: 3px solid #7c3aed;
              padding: 15px;
              text-align: center;
              margin: 20px 0;
              border-radius: 8px;
              page-break-inside: avoid;
            }
            .risk-score {
              font-size: 28px;
              font-weight: bold;
              color: #7c3aed;
              margin: 8px 0;
            }
            .risk-rating {
              font-size: 16px;
              font-weight: 600;
              color: #374151;
              margin: 4px 0;
            }
            .narrative {
              text-align: justify;
              line-height: 1.7;
              margin: 15px 0;
              word-wrap: break-word;
              hyphens: auto;
              orphans: 3;
              widows: 3;
              font-size: 11px;
            }
            .narrative p {
              margin-bottom: 12px;
              page-break-inside: avoid;
            }
            .cdd-table {
              width: 100%;
              border-collapse: collapse;
              margin: 15px 0;
              border: 2px solid #374151;
              font-size: 11px;
              page-break-inside: avoid;
            }
            .cdd-table th,
            .cdd-table td {
              border: 1px solid #374151;
              padding: 8px 10px;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
            }
            .cdd-table th {
              background: #f3f4f6;
              font-weight: bold;
              width: 35%;
              font-size: 10px;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #7c3aed;
              font-size: 9px;
              color: #6b7280;
              page-break-inside: avoid;
            }
            .signature-section {
              margin-top: 30px;
              page-break-inside: avoid;
            }
            .signature-line {
              border-bottom: 2px solid #374151;
              width: 200px;
              display: inline-block;
              margin-left: 20px;
              height: 20px;
            }
            @media print {
              body { margin: 0; }
              * { -webkit-print-color-adjust: exact !important; }
            }
          </style>
        </head>
        <body>
          <div class="report-container">
            <!-- Header -->
            <div class="header">
              <h1 class="title">Customer Risk Assessment Report</h1>
              <p class="subtitle">Prepared in line with UAE AML/CFT Regulations</p>
              <div class="report-id">Report ID: ${submission.id} | Generated: ${new Date().toLocaleDateString()}</div>
            </div>

            <!-- Client Information -->
            <div class="section-title">Client Information</div>
            <table class="info-table">
              <tbody>
                <tr>
                  <th>Client Name</th>
                  <td>${reportData.clientInfo.clientName}</td>
                </tr>
                <tr>
                  <th>Nationality</th>
                  <td>${reportData.clientInfo.nationality}</td>
                </tr>
                <tr>
                  <th>Company Name</th>
                  <td>${reportData.clientInfo.companyName}</td>
                </tr>
                <tr>
                  <th>Business/Profession</th>
                  <td>${reportData.clientInfo.businessProfession}</td>
                </tr>
                <tr>
                  <th>Industry/Sector</th>
                  <td>${reportData.clientInfo.industrySector}</td>
                </tr>
                <tr>
                  <th>Transaction Type</th>
                  <td>${reportData.clientInfo.transactionType}</td>
                </tr>
                <tr>
                  <th>Transaction Value</th>
                  <td>${reportData.clientInfo.transactionValue}</td>
                </tr>
                <tr>
                  <th>Mode of Payment</th>
                  <td>${reportData.clientInfo.modeOfPayment}</td>
                </tr>
                <tr>
                  <th>Date of Agreement</th>
                  <td>${reportData.clientInfo.dateOfAgreement}</td>
                </tr>
                <tr>
                  <th>Onboarding Method</th>
                  <td>${reportData.clientInfo.onboardingMethod}</td>
                </tr>
                <tr>
                  <th>Onboarding Location</th>
                  <td>${reportData.clientInfo.onboardingLocation}</td>
                </tr>
              </tbody>
            </table>

            <!-- Risk Assessment Result -->
            <div class="risk-box">
              <h3 style="margin: 0 0 15px 0; font-size: 16px; font-weight: bold;">Risk Assessment Result</h3>
              <div class="risk-score">${submission.data.riskScore}/5.0</div>
              <div class="risk-rating">${submission.data.riskRating}</div>
              <div style="font-size: 12px; color: #6b7280; margin-top: 8px;">${submission.data.weightage}</div>
            </div>

            <!-- Detailed Narrative Report -->
            <div class="section-title">Detailed Narrative Report</div>
            <div class="narrative">
              ${reportData.narrative.split('\n\n').map(paragraph => 
                `<p>${paragraph.trim()}</p>`
              ).join('')}
            </div>

            <!-- Customer Due Diligence Results -->
            <div class="section-title">Customer Due Diligence Results</div>
            <table class="cdd-table">
              <tbody>
                <tr>
                  <th>Identity Verification</th>
                  <td>${reportData.cddResults.identityVerification}</td>
                </tr>
                <tr>
                  <th>UBO Identification</th>
                  <td>${reportData.cddResults.uboIdentification}</td>
                </tr>
                <tr>
                  <th>Source of Funds Verification</th>
                  <td>${reportData.cddResults.sourceOfFundsVerification}</td>
                </tr>
                <tr>
                  <th>Sanctions Screening</th>
                  <td>${reportData.cddResults.sanctionsScreening}</td>
                </tr>
                <tr>
                  <th>Negative Media Screening</th>
                  <td>${reportData.cddResults.negativeMediaScreening}</td>
                </tr>
              </tbody>
            </table>

            <!-- Risk Mitigation Measures -->
            <div class="section-title">Risk Mitigation Measures</div>
            <div class="narrative">
              <p><strong>Enhanced Due Diligence:</strong> ${reportData.riskAssessment.eddRequired}</p>
              <p><strong>Ongoing Monitoring:</strong> ${reportData.riskAssessment.ongoingMonitoring}</p>
            </div>

            <!-- Conclusion -->
            <div class="section-title">Conclusion</div>
            <div class="narrative">
              ${reportData.conclusion.split('\n\n').map(paragraph => 
                `<p>${paragraph.trim()}</p>`
              ).join('')}
            </div>

            <!-- Signature Section -->
            <div class="signature-section">
              <div class="section-title">Final Sign-Off</div>
              <div style="margin: 20px 0;">
                <p>Signature of Compliance Officer: <span class="signature-line"></span></p>
              </div>
              <div style="margin: 20px 0;">
                <p>Signature of Senior Management: <span class="signature-line"></span></p>
              </div>
              <div style="margin: 20px 0;">
                <p>Date of Signature: <span class="signature-line"></span></p>
              </div>
            </div>

            <!-- Footer -->
            <div class="footer">
              <p style="font-weight: bold; margin: 8px 0;">© 2025 ADS Management Tax Consultancy LLC. All rights reserved.</p>
              <p style="margin: 4px 0;">Professional Compliance Solutions | UAE AML/CFT Regulations | FATF Standards</p>
              <p style="margin: 4px 0;">This document contains confidential information and is intended solely for authorized personnel.</p>
            </div>
          </div>
        </body>
        </html>
      `;

      // Create temporary iframe for PDF generation
      const iframe = document.createElement('iframe');
      iframe.style.position = 'absolute';
      iframe.style.left = '-9999px';
      iframe.style.width = '794px'; // A4 width at 96 DPI
      iframe.style.height = '1123px'; // A4 height
      document.body.appendChild(iframe);

      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!iframeDoc) throw new Error('Could not access iframe document');
      
      iframeDoc.open();
      iframeDoc.write(htmlContent);
      iframeDoc.close();

      // Wait for fonts and images to load
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = await html2canvas(iframeDoc.body, {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: Math.max(1123, iframeDoc.body.scrollHeight),
        windowWidth: 794,
        windowHeight: 1123,
        scrollX: 0,
        scrollY: 0
      });

      document.body.removeChild(iframe);

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4', {
        compress: true,
        precision: 2
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth - 30; // 15mm margin on each side
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 15; // 15mm top margin

      pdf.addImage(imgData, 'PNG', 15, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= (pdfHeight - 30); // Account for margins

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight + 15; // 15mm top margin
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 15, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= (pdfHeight - 30);
      }

      pdf.save(`CRA-Report-${submission.clientName}-${submission.id}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const downloadAsWord = async () => {
    try {
      const reportData = submission.data.generatedReport;
      
      const doc = new Document({
        creator: "ADS Management Tax Consultancy LLC",
        title: `CRA Report - ${submission.clientName}`,
        description: "Customer Risk Assessment Report",
        styles: {
          default: {
            document: {
              run: {
                font: "Arial",
                size: 22,
              },
            },
          },
          paragraphStyles: [
            {
              id: "heading1",
              name: "Heading 1",
              basedOn: "Normal",
              next: "Normal",
              run: {
                size: 32,
                bold: true,
                font: "Arial",
              },
              paragraph: {
                spacing: { after: 240 },
                alignment: AlignmentType.CENTER,
              },
            },
            {
              id: "heading2",
              name: "Heading 2", 
              basedOn: "Normal",
              next: "Normal",
              run: {
                size: 28,
                bold: true,
                font: "Arial",
              },
              paragraph: {
                spacing: { before: 240, after: 120 },
              },
            },
          ],
        },
        sections: [{
          properties: {
            page: {
              margin: {
                top: 1134, // 0.8 inch
                right: 1134,
                bottom: 1134,
                left: 1134,
              },
            },
          },
          children: [
            // Title
            new Paragraph({
              children: [
                new TextRun({
                  text: "Customer Risk Assessment Report",
                  bold: true,
                  size: 36,
                  font: "Arial"
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 },
            }),
            
            // Subtitle
            new Paragraph({
              children: [
                new TextRun({
                  text: "Prepared in line with UAE AML/CFT Regulations",
                  italics: true,
                  size: 24,
                  font: "Arial"
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 300 },
            }),

            // Report ID
            new Paragraph({
              children: [
                new TextRun({
                  text: `Report ID: ${submission.id} | Generated: ${new Date().toLocaleDateString()}`,
                  size: 20,
                  font: "Arial"
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 400 },
            }),

            // Client Information Table
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              margins: {
                top: 100,
                bottom: 100,
                right: 100,
                left: 100,
              },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 2 },
                bottom: { style: BorderStyle.SINGLE, size: 2 },
                left: { style: BorderStyle.SINGLE, size: 2 },
                right: { style: BorderStyle.SINGLE, size: 2 },
                insideHorizontal: { style: BorderStyle.SINGLE, size: 2 },
                insideVertical: { style: BorderStyle.SINGLE, size: 2 },
              },
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: "Client Name:", bold: true, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      width: { size: 30, type: WidthType.PERCENTAGE },
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: reportData.clientInfo.clientName, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: "Nationality:", bold: true, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: reportData.clientInfo.nationality, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: "Company Name:", bold: true, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: reportData.clientInfo.companyName, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: "Transaction Value:", bold: true, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: reportData.clientInfo.transactionValue, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                  ],
                }),
                new TableRow({
                  children: [
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: "Risk Score:", bold: true, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                    new TableCell({
                      children: [new Paragraph({ 
                        children: [new TextRun({ text: `${submission.data.riskScore}/5.0 - ${submission.data.riskRating}`, font: "Arial", size: 20 })],
                        spacing: { before: 100, after: 100 }
                      })],
                      margins: { top: 100, bottom: 100, left: 200, right: 200 },
                    }),
                  ],
                }),
              ],
            }),

            // Narrative Report
            new Paragraph({
              children: [
                new TextRun({
                  text: "Detailed Narrative Report",
                  bold: true,
                  size: 28,
                  font: "Arial"
                }),
              ],
              style: "heading2",
              spacing: { before: 480, after: 240 },
            }),

            // Split narrative into smaller paragraphs to prevent overflow
            ...reportData.narrative.split('. ').reduce((acc, sentence, index, array) => {
              const chunkSize = 3; // 3 sentences per paragraph
              const chunkIndex = Math.floor(index / chunkSize);
              
              if (!acc[chunkIndex]) {
                acc[chunkIndex] = [];
              }
              
              acc[chunkIndex].push(sentence + (index < array.length - 1 ? '.' : ''));
              
              return acc;
            }, [] as string[][]).map((chunk, index) => 
              new Paragraph({
                children: [
                  new TextRun({
                    text: chunk.join(' ').trim(),
                    font: "Arial",
                    size: 20
                  }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.JUSTIFIED,
              })
            ),

            // CDD Results
            new Paragraph({
              children: [
                new TextRun({
                  text: "Customer Due Diligence Results",
                  bold: true,
                  size: 28,
                  font: "Arial",
                }),
              ],
              style: "heading2",
              spacing: { before: 480, after: 240 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Identity Verification: ${reportData.cddResults.identityVerification}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `UBO Identification: ${reportData.cddResults.uboIdentification}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Source of Funds Verification: ${reportData.cddResults.sourceOfFundsVerification}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Sanctions Screening: ${reportData.cddResults.sanctionsScreening}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Negative Media Screening: ${reportData.cddResults.negativeMediaScreening}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 240 },
            }),

            // Risk Mitigation
            new Paragraph({
              children: [
                new TextRun({
                  text: "Risk Mitigation Measures",
                  bold: true,
                  size: 28,
                  font: "Arial",
                }),
              ],
              style: "heading2",
              spacing: { before: 480, after: 240 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Enhanced Due Diligence: ${reportData.riskAssessment.eddRequired}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Ongoing Monitoring: ${reportData.riskAssessment.ongoingMonitoring}`,
                  font: "Arial",
                  size: 20
                }),
              ],
              spacing: { after: 240 },
            }),

            // Conclusion
            new Paragraph({
              children: [
                new TextRun({
                  text: "Conclusion",
                  bold: true,
                  size: 28,
                  font: "Arial",
                }),
              ],
              style: "heading2",
              spacing: { before: 480, after: 240 },
            }),

            // Split conclusion into smaller paragraphs
            ...reportData.conclusion.split('. ').reduce((acc, sentence, index, array) => {
              const chunkSize = 3; // 3 sentences per paragraph
              const chunkIndex = Math.floor(index / chunkSize);
              
              if (!acc[chunkIndex]) {
                acc[chunkIndex] = [];
              }
              
              acc[chunkIndex].push(sentence + (index < array.length - 1 ? '.' : ''));
              
              return acc;
            }, [] as string[][]).map((chunk, index) => 
              new Paragraph({
                children: [
                  new TextRun({
                    text: chunk.join(' ').trim(),
                    font: "Arial",
                    size: 20
                  }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.JUSTIFIED,
              })
            ),

            // Page break before signatures
            new Paragraph({
              children: [new TextRun({ text: "", font: "Arial" })],
              pageBreakBefore: true,
            }),

            // Final Sign-Off
            new Paragraph({
              children: [
                new TextRun({
                  text: "Final Sign-Off",
                  bold: true,
                  size: 28,
                  font: "Arial"
                }),
              ],
              style: "heading2",
              spacing: { before: 240, after: 240 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: "Signature of Compliance Officer: ____________________",
                  font: "Arial",
                  size: 22
                }),
              ],
              spacing: { after: 300 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: "Signature of Senior Management: ____________________",
                  font: "Arial",
                  size: 22
                }),
              ],
              spacing: { after: 300 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: `Date of Signature: ${new Date().toLocaleDateString()}`,
                  font: "Arial",
                  size: 22
                }),
              ],
              spacing: { after: 480 },
            }),

            // Footer
            new Paragraph({
              children: [
                new TextRun({
                  text: "© 2025 ADS Management Tax Consultancy LLC. All rights reserved.",
                  font: "Arial",
                  size: 18,
                  italics: true
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { before: 480 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: "Professional Compliance Solutions | UAE AML/CFT Regulations | FATF Standards",
                  font: "Arial",
                  size: 16,
                  italics: true
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: { after: 120 },
            }),

            new Paragraph({
              children: [
                new TextRun({
                  text: "This document contains confidential information and is intended solely for authorized personnel.",
                  font: "Arial",
                  size: 16,
                  italics: true
                }),
              ],
              alignment: AlignmentType.CENTER,
            }),
          ],
        }],
      });

      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `CRA-Report-${submission.clientName}-${submission.id}.docx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error generating Word document:', error);
      alert('Error generating Word document. Please try again.');
    }
  };

  const downloadAsImage = async () => {
    try {
      const reportData = submission.data.generatedReport;
      
      // Create complete HTML content for image generation
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
          <style>
            body {
              font-family: 'Inter', Arial, sans-serif;
              margin: 0;
              padding: 20mm;
              background: white;
              color: #333;
              line-height: 1.6;
              font-size: 11px;
              width: 170mm;
              max-width: 170mm;
            }
            .header {
              text-align: center;
              margin-bottom: 25px;
              border-bottom: 3px solid #7c3aed;
              padding-bottom: 20px;
            }
            .title {
              font-size: 22px;
              font-weight: bold;
              color: #1f2937;
              margin: 0 0 8px 0;
              line-height: 1.3;
            }
            .subtitle {
              font-size: 14px;
              color: #7c3aed;
              font-weight: 500;
              margin: 0 0 12px 0;
            }
            .report-id {
              font-size: 10px;
              color: #6b7280;
              margin: 8px 0;
            }
            .info-table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
              border: 2px solid #374151;
              font-size: 11px;
            }
            .info-table th,
            .info-table td {
              border: 1px solid #374151;
              padding: 8px 10px;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
              hyphens: auto;
            }
            .info-table th {
              background: #f3f4f6;
              font-weight: bold;
              width: 30%;
              font-size: 10px;
            }
            .info-table td {
              font-size: 11px;
              line-height: 1.4;
            }
            .section-title {
              background: #7c3aed;
              color: white;
              padding: 10px 15px;
              margin: 25px 0 15px 0;
              font-weight: bold;
              font-size: 14px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .risk-box {
              background: #f8fafc;
              border: 3px solid #7c3aed;
              padding: 15px;
              text-align: center;
              margin: 20px 0;
              border-radius: 8px;
            }
            .risk-score {
              font-size: 28px;
              font-weight: bold;
              color: #7c3aed;
              margin: 8px 0;
            }
            .risk-rating {
              font-size: 16px;
              font-weight: 600;
              color: #374151;
              margin: 4px 0;
            }
            .narrative {
              text-align: justify;
              line-height: 1.7;
              margin: 15px 0;
              word-wrap: break-word;
              hyphens: auto;
              font-size: 11px;
            }
            .narrative p {
              margin-bottom: 12px;
            }
            .cdd-table {
              width: 100%;
              border-collapse: collapse;
              margin: 15px 0;
              border: 2px solid #374151;
              font-size: 11px;
            }
            .cdd-table th,
            .cdd-table td {
              border: 1px solid #374151;
              padding: 8px 10px;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
            }
            .cdd-table th {
              background: #f3f4f6;
              font-weight: bold;
              width: 35%;
              font-size: 10px;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #7c3aed;
              font-size: 9px;
              color: #6b7280;
            }
            .signature-section {
              margin-top: 30px;
            }
            .signature-line {
              border-bottom: 2px solid #374151;
              width: 200px;
              display: inline-block;
              margin-left: 20px;
              height: 20px;
            }
          </style>
        </head>
        <body>
          <!-- Header -->
          <div class="header">
            <h1 class="title">Customer Risk Assessment Report</h1>
            <p class="subtitle">Prepared in line with UAE AML/CFT Regulations</p>
            <div class="report-id">Report ID: ${submission.id} | Generated: ${new Date().toLocaleDateString()}</div>
          </div>

          <!-- Client Information -->
          <div class="section-title">Client Information</div>
          <table class="info-table">
            <tbody>
              <tr>
                <th>Client Name</th>
                <td>${reportData.clientInfo.clientName}</td>
              </tr>
              <tr>
                <th>Nationality</th>
                <td>${reportData.clientInfo.nationality}</td>
              </tr>
              <tr>
                <th>Company Name</th>
                <td>${reportData.clientInfo.companyName}</td>
              </tr>
              <tr>
                <th>Business/Profession</th>
                <td>${reportData.clientInfo.businessProfession}</td>
              </tr>
              <tr>
                <th>Industry/Sector</th>
                <td>${reportData.clientInfo.industrySector}</td>
              </tr>
              <tr>
                <th>Transaction Type</th>
                <td>${reportData.clientInfo.transactionType}</td>
              </tr>
              <tr>
                <th>Transaction Value</th>
                <td>${reportData.clientInfo.transactionValue}</td>
              </tr>
              <tr>
                <th>Mode of Payment</th>
                <td>${reportData.clientInfo.modeOfPayment}</td>
              </tr>
              <tr>
                <th>Date of Agreement</th>
                <td>${reportData.clientInfo.dateOfAgreement}</td>
              </tr>
              <tr>
                <th>Onboarding Method</th>
                <td>${reportData.clientInfo.onboardingMethod}</td>
              </tr>
              <tr>
                <th>Onboarding Location</th>
                <td>${reportData.clientInfo.onboardingLocation}</td>
              </tr>
            </tbody>
          </table>

          <!-- Risk Assessment Result -->
          <div class="risk-box">
            <h3 style="margin: 0 0 15px 0; font-size: 16px; font-weight: bold;">Risk Assessment Result</h3>
            <div class="risk-score">${submission.data.riskScore}/5.0</div>
            <div class="risk-rating">${submission.data.riskRating}</div>
            <div style="font-size: 12px; color: #6b7280; margin-top: 8px;">${submission.data.weightage}</div>
          </div>

          <!-- Detailed Narrative Report -->
          <div class="section-title">Detailed Narrative Report</div>
          <div class="narrative">
            ${reportData.narrative.split('\n\n').map(paragraph => 
              `<p>${paragraph.trim()}</p>`
            ).join('')}
          </div>

          <!-- Customer Due Diligence Results -->
          <div class="section-title">Customer Due Diligence Results</div>
          <table class="cdd-table">
            <tbody>
              <tr>
                <th>Identity Verification</th>
                <td>${reportData.cddResults.identityVerification}</td>
              </tr>
              <tr>
                <th>UBO Identification</th>
                <td>${reportData.cddResults.uboIdentification}</td>
              </tr>
              <tr>
                <th>Source of Funds Verification</th>
                <td>${reportData.cddResults.sourceOfFundsVerification}</td>
              </tr>
              <tr>
                <th>Sanctions Screening</th>
                <td>${reportData.cddResults.sanctionsScreening}</td>
              </tr>
              <tr>
                <th>Negative Media Screening</th>
                <td>${reportData.cddResults.negativeMediaScreening}</td>
              </tr>
            </tbody>
          </table>

          <!-- Risk Mitigation Measures -->
          <div class="section-title">Risk Mitigation Measures</div>
          <div class="narrative">
            <p><strong>Enhanced Due Diligence:</strong> ${reportData.riskAssessment.eddRequired}</p>
            <p><strong>Ongoing Monitoring:</strong> ${reportData.riskAssessment.ongoingMonitoring}</p>
          </div>

          <!-- Conclusion -->
          <div class="section-title">Conclusion</div>
          <div class="narrative">
            ${reportData.conclusion.split('\n\n').map(paragraph => 
              `<p>${paragraph.trim()}</p>`
            ).join('')}
          </div>

          <!-- Signature Section -->
          <div class="signature-section">
            <div class="section-title">Final Sign-Off</div>
            <div style="margin: 20px 0;">
              <p>Signature of Compliance Officer: <span class="signature-line"></span></p>
            </div>
            <div style="margin: 20px 0;">
              <p>Signature of Senior Management: <span class="signature-line"></span></p>
            </div>
            <div style="margin: 20px 0;">
              <p>Date of Signature: <span class="signature-line"></span></p>
            </div>
          </div>

          <!-- Footer -->
          <div class="footer">
            <p style="font-weight: bold; margin: 8px 0;">© 2025 ADS Management Tax Consultancy LLC. All rights reserved.</p>
            <p style="margin: 4px 0;">Professional Compliance Solutions | UAE AML/CFT Regulations | FATF Standards</p>
            <p style="margin: 4px 0;">This document contains confidential information and is intended solely for authorized personnel.</p>
          </div>
        </body>
        </html>
      `;

      // Create temporary iframe for image generation
      const iframe = document.createElement('iframe');
      iframe.style.position = 'absolute';
      iframe.style.left = '-9999px';
      iframe.style.width = '794px'; // A4 width
      iframe.style.height = '1123px'; // A4 height
      document.body.appendChild(iframe);

      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!iframeDoc) throw new Error('Could not access iframe document');

      iframeDoc.open();
      iframeDoc.write(htmlContent);
      iframeDoc.close();

      // Wait for content to load
      await new Promise(resolve => setTimeout(resolve, 1000));

      const canvas = await html2canvas(iframeDoc.body, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
        scrollX: 0,
        scrollY: 0
      });

      document.body.removeChild(iframe);

      const link = document.createElement('a');
      link.download = `CRA-Report-${submission.clientName}-${submission.id}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
      alert('Error generating image. Please try again.');
    }
  };

  const handlePrint = () => {
    const reportData = submission.data.generatedReport;
    
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>CRA Report - ${submission.clientName}</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
          <style>
            @page {
              size: A4;
              margin: 15mm;
            }
            body { 
              font-family: 'Inter', Arial, sans-serif; 
              margin: 0; 
              padding: 0; 
              background: white;
              color: #333;
              line-height: 1.6;
              font-size: 11px;
              width: 180mm;
              max-width: 180mm;
            }
            .header {
              text-align: center;
              margin-bottom: 25px;
              border-bottom: 3px solid #7c3aed;
              padding-bottom: 20px;
              page-break-after: avoid;
            }
            .title {
              font-size: 22px;
              font-weight: bold;
              color: #1f2937;
              margin: 0 0 8px 0;
              line-height: 1.3;
            }
            .subtitle {
              font-size: 14px;
              color: #7c3aed;
              font-weight: 500;
              margin: 0 0 12px 0;
            }
            .report-id {
              font-size: 10px;
              color: #6b7280;
              margin: 8px 0;
            }
            .info-table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
              border: 2px solid #374151;
              font-size: 11px;
              page-break-inside: avoid;
            }
            .info-table th,
            .info-table td {
              border: 1px solid #374151;
              padding: 8px 10px;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
              hyphens: auto;
            }
            .info-table th {
              background: #f3f4f6;
              font-weight: bold;
              width: 30%;
              font-size: 10px;
            }
            .info-table td {
              font-size: 11px;
              line-height: 1.4;
            }
            .section-title {
              background: #7c3aed;
              color: white;
              padding: 10px 15px;
              margin: 25px 0 15px 0;
              font-weight: bold;
              font-size: 14px;
              page-break-after: avoid;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .risk-box {
              background: #f8fafc;
              border: 3px solid #7c3aed;
              padding: 15px;
              text-align: center;
              margin: 20px 0;
              border-radius: 8px;
              page-break-inside: avoid;
            }
            .risk-score {
              font-size: 28px;
              font-weight: bold;
              color: #7c3aed;
              margin: 8px 0;
            }
            .risk-rating {
              font-size: 16px;
              font-weight: 600;
              color: #374151;
              margin: 4px 0;
            }
            .narrative {
              text-align: justify;
              line-height: 1.7;
              margin: 15px 0;
              word-wrap: break-word;
              hyphens: auto;
              orphans: 3;
              widows: 3;
              font-size: 11px;
            }
            .narrative p {
              margin-bottom: 12px;
              page-break-inside: avoid;
            }
            .cdd-table {
              width: 100%;
              border-collapse: collapse;
              margin: 15px 0;
              border: 2px solid #374151;
              font-size: 11px;
              page-break-inside: avoid;
            }
            .cdd-table th,
            .cdd-table td {
              border: 1px solid #374151;
              padding: 8px 10px;
              text-align: left;
              vertical-align: top;
              word-wrap: break-word;
            }
            .cdd-table th {
              background: #f3f4f6;
              font-weight: bold;
              width: 35%;
              font-size: 10px;
            }
            .footer {
              text-align: center;
              margin-top: 30px;
              padding-top: 20px;
              border-top: 2px solid #7c3aed;
              font-size: 9px;
              color: #6b7280;
              page-break-inside: avoid;
            }
            .signature-section {
              margin-top: 30px;
              page-break-inside: avoid;
            }
            .signature-line {
              border-bottom: 2px solid #374151;
              width: 200px;
              display: inline-block;
              margin-left: 20px;
              height: 20px;
            }
            @media print {
              body { 
                margin: 0; 
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
              }
            }
          </style>
        </head>
        <body>
          <!-- Header -->
          <div class="header">
            <h1 class="title">Customer Risk Assessment Report</h1>
            <p class="subtitle">Prepared in line with UAE AML/CFT Regulations</p>
            <div class="report-id">Report ID: ${submission.id} | Generated: ${new Date().toLocaleDateString()}</div>
          </div>

          <!-- Client Information -->
          <div class="section-title">Client Information</div>
          <table class="info-table">
            <tbody>
              <tr>
                <th>Client Name</th>
                <td>${reportData.clientInfo.clientName}</td>
              </tr>
              <tr>
                <th>Nationality</th>
                <td>${reportData.clientInfo.nationality}</td>
              </tr>
              <tr>
                <th>Company Name</th>
                <td>${reportData.clientInfo.companyName}</td>
              </tr>
              <tr>
                <th>Business/Profession</th>
                <td>${reportData.clientInfo.businessProfession}</td>
              </tr>
              <tr>
                <th>Industry/Sector</th>
                <td>${reportData.clientInfo.industrySector}</td>
              </tr>
              <tr>
                <th>Transaction Type</th>
                <td>${reportData.clientInfo.transactionType}</td>
              </tr>
              <tr>
                <th>Transaction Value</th>
                <td>${reportData.clientInfo.transactionValue}</td>
              </tr>
              <tr>
                <th>Mode of Payment</th>
                <td>${reportData.clientInfo.modeOfPayment}</td>
              </tr>
              <tr>
                <th>Date of Agreement</th>
                <td>${reportData.clientInfo.dateOfAgreement}</td>
              </tr>
              <tr>
                <th>Onboarding Method</th>
                <td>${reportData.clientInfo.onboardingMethod}</td>
              </tr>
              <tr>
                <th>Onboarding Location</th>
                <td>${reportData.clientInfo.onboardingLocation}</td>
              </tr>
            </tbody>
          </table>

          <!-- Risk Assessment Result -->
          <div class="risk-box">
            <h3 style="margin: 0 0 15px 0; font-size: 16px; font-weight: bold;">Risk Assessment Result</h3>
            <div class="risk-score">${submission.data.riskScore}/5.0</div>
            <div class="risk-rating">${submission.data.riskRating}</div>
            <div style="font-size: 12px; color: #6b7280; margin-top: 8px;">${submission.data.weightage}</div>
          </div>

          <!-- Detailed Narrative Report -->
          <div class="section-title">Detailed Narrative Report</div>
          <div class="narrative">
            ${reportData.narrative.split('\n\n').map(paragraph => 
              `<p>${paragraph.trim()}</p>`
            ).join('')}
          </div>

          <!-- Customer Due Diligence Results -->
          <div class="section-title">Customer Due Diligence Results</div>
          <table class="cdd-table">
            <tbody>
              <tr>
                <th>Identity Verification</th>
                <td>${reportData.cddResults.identityVerification}</td>
              </tr>
              <tr>
                <th>UBO Identification</th>
                <td>${reportData.cddResults.uboIdentification}</td>
              </tr>
              <tr>
                <th>Source of Funds Verification</th>
                <td>${reportData.cddResults.sourceOfFundsVerification}</td>
              </tr>
              <tr>
                <th>Sanctions Screening</th>
                <td>${reportData.cddResults.sanctionsScreening}</td>
              </tr>
              <tr>
                <th>Negative Media Screening</th>
                <td>${reportData.cddResults.negativeMediaScreening}</td>
              </tr>
            </tbody>
          </table>

          <!-- Risk Mitigation Measures -->
          <div class="section-title">Risk Mitigation Measures</div>
          <div class="narrative">
            <p><strong>Enhanced Due Diligence:</strong> ${reportData.riskAssessment.eddRequired}</p>
            <p><strong>Ongoing Monitoring:</strong> ${reportData.riskAssessment.ongoingMonitoring}</p>
          </div>

          <!-- Conclusion -->
          <div class="section-title">Conclusion</div>
          <div class="narrative">
            ${reportData.conclusion.split('\n\n').map(paragraph => 
              `<p>${paragraph.trim()}</p>`
            ).join('')}
          </div>

          <!-- Signature Section -->
          <div class="signature-section">
            <div class="section-title">Final Sign-Off</div>
            <div style="margin: 20px 0;">
              <p>Signature of Compliance Officer: <span class="signature-line"></span></p>
            </div>
            <div style="margin: 20px 0;">
              <p>Signature of Senior Management: <span class="signature-line"></span></p>
            </div>
            <div style="margin: 20px 0;">
              <p>Date of Signature: <span class="signature-line"></span></p>
            </div>
          </div>

          <!-- Footer -->
          <div class="footer">
            <p style="font-weight: bold; margin: 8px 0;">© 2025 ADS Management Tax Consultancy LLC. All rights reserved.</p>
            <p style="margin: 4px 0;">Professional Compliance Solutions | UAE AML/CFT Regulations | FATF Standards</p>
            <p style="margin: 4px 0;">This document contains confidential information and is intended solely for authorized personnel.</p>
          </div>
        </body>
        </html>
      `;
      
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 250);
  };

  const renderFilePreviewInReport = (file: File | File[] | null, label: string) => {
    if (!file) return 'Not provided';
    
    const files = Array.isArray(file) ? file : [file];
    
    return files.map((f, index) => {
      const isImage = f.type?.startsWith('image/');
      
      return (
        <div key={index} className="border-2 border-gray-200 rounded-lg p-4 bg-gray-50 mb-3">
          <div className="flex items-center space-x-4">
            {isImage ? (
              <div className="flex-shrink-0">
                <img 
                  src={URL.createObjectURL(f)} 
                  alt={label}
                  className="w-16 h-16 object-cover rounded-lg border border-gray-300"
                  onLoad={(e) => URL.revokeObjectURL((e.target as HTMLImageElement).src)}
                />
              </div>
            ) : (
              <div className="flex-shrink-0 w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            )}
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 text-sm">{f.name}</h4>
              <p className="text-xs text-gray-600">
                {(f.size / 1024 / 1024).toFixed(2)} MB • {f.type || 'Unknown type'}
              </p>
              <button
                onClick={() => {
                  const url = URL.createObjectURL(f);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = f.name;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  URL.revokeObjectURL(url);
                }}
                className="mt-1 inline-flex items-center px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
              >
                <Download className="h-3 w-3 mr-1" />
                Download
              </button>
            </div>
          </div>
        </div>
      );
    });
  };

  const formatFieldValue = (value: any): string => {
    if (value === null || value === undefined || value === '') {
      return 'Not provided';
    }
    
    // Handle File objects
    if (value instanceof File) {
      return `📎 ${value.name} (${(value.size / 1024 / 1024).toFixed(2)} MB)`;
    }
    
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    
    if (typeof value === 'object') {
      if (Array.isArray(value)) {
        if (value.length === 0) return 'Not provided';
        
        // Handle array of files
        if (value.every(item => item instanceof File)) {
          return value.map(file => `📎 ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`).join(', ');
        }
        
        return value.join(', ');
      }
      
      return JSON.stringify(value, null, 2);
    }
    
    return String(value);
  };

  const getRiskScoreColor = (score: number) => {
    if (score < 2) return { bg: 'bg-green-50', border: 'border-green-500', text: 'text-green-800' };
    if (score < 3) return { bg: 'bg-blue-50', border: 'border-blue-500', text: 'text-blue-800' };
    if (score < 4) return { bg: 'bg-yellow-50', border: 'border-yellow-500', text: 'text-yellow-800' };
    if (score < 5) return { bg: 'bg-orange-50', border: 'border-orange-500', text: 'text-orange-800' };
    return { bg: 'bg-red-50', border: 'border-red-500', text: 'text-red-800' };
  };

  const reportData = submission.data.generatedReport;
  const riskColors = getRiskScoreColor(parseFloat(submission.data.riskScore));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-purple-50 to-indigo-50">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">
              Customer Risk Assessment Report
            </h3>
            <p className="text-gray-600 mt-1">
              {submission.clientName} - {submission.category}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              title="Print"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </button>
            <button
              onClick={downloadAsWord}
              className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              title="Download as Word"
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
        <div className="flex-1 overflow-y-auto p-6 max-h-[calc(90vh-200px)]">
          <div ref={contentRef} className="bg-white max-w-none">
            {/* Header - No Logo */}
            <div className="text-center mb-8 border-b-4 border-purple-600 pb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Customer Risk Assessment Report
              </h1>
              <p className="text-lg text-purple-600 font-medium">
                Prepared in line with UAE AML/CFT Regulations
              </p>
              <div className="text-sm text-gray-600 mt-4">
                Report ID: {submission.id} | Generated: {new Date().toLocaleDateString()}
              </div>
            </div>

            {/* Client Information Table */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white bg-purple-600 p-4 mb-4">
                CLIENT INFORMATION
              </h2>
              <table className="w-full border-collapse border-2 border-gray-400">
                <tbody>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100 w-1/3">Client Name</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.clientName}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Nationality</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.nationality}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Company Name</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.companyName}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Business/Profession</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.businessProfession}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Industry/Sector</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.industrySector}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Transaction Type</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.transactionType}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Transaction Value</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.transactionValue}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Mode of Payment</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.modeOfPayment}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Date of Agreement</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.dateOfAgreement}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Onboarding Method</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.onboardingMethod}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Onboarding Location</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.clientInfo.onboardingLocation}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Risk Score Visualization */}
            <div className={`${riskColors.bg} ${riskColors.border} border-3 rounded-lg p-6 mb-8`}>
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <BarChart3 className="h-6 w-6 mr-2" />
                Risk Assessment Result
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className={`text-4xl font-bold ${riskColors.text} mb-2`}>
                    {submission.data.riskScore}
                  </div>
                  <div className="text-sm text-gray-600">Risk Score</div>
                </div>
                <div>
                  <div className={`text-2xl font-bold ${riskColors.text} mb-2`}>
                    {submission.data.riskRating}
                  </div>
                  <div className="text-sm text-gray-600">Risk Rating</div>
                </div>
                <div>
                  <div className={`text-lg font-bold ${riskColors.text} mb-2`}>
                    {submission.data.weightage}
                  </div>
                  <div className="text-sm text-gray-600">Monitoring Frequency</div>
                </div>
              </div>
            </div>

            {/* Detailed Narrative Report */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white bg-purple-600 p-4 mb-4">
                DETAILED NARRATIVE REPORT
              </h2>
              <div className="text-gray-800 leading-relaxed text-justify space-y-4">
                {reportData.narrative.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph.trim()}</p>
                ))}
              </div>
            </div>

            {/* CDD Results */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white bg-purple-600 p-4 mb-4">
                CUSTOMER DUE DILIGENCE RESULTS
              </h2>
              <table className="w-full border-collapse border-2 border-gray-400">
                <tbody>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100 w-1/3">Identity Verification</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.cddResults.identityVerification}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">UBO Identification</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.cddResults.uboIdentification}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Source of Funds Verification</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.cddResults.sourceOfFundsVerification}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Sanctions Screening</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.cddResults.sanctionsScreening}</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-400 px-4 py-3 font-bold bg-gray-100">Negative Media Screening</td>
                    <td className="border border-gray-400 px-4 py-3">{reportData.cddResults.negativeMediaScreening}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Risk Mitigation */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white bg-purple-600 p-4 mb-4">
                RISK MITIGATION MEASURES
              </h2>
              <div className="space-y-4 text-gray-800">
                <p><strong>Enhanced Due Diligence:</strong> {reportData.riskAssessment.eddRequired}</p>
                <p><strong>Ongoing Monitoring:</strong> {reportData.riskAssessment.ongoingMonitoring}</p>
              </div>
            </div>

            {/* Conclusion */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white bg-purple-600 p-4 mb-4">
                CONCLUSION
              </h2>
              <div className="text-gray-800 leading-relaxed text-justify">
                {reportData.conclusion.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph.trim()}</p>
                ))}
              </div>
            </div>

            {/* Final Sign-Off */}
            <div className="border-t-4 border-purple-600 pt-8">
              <h2 className="text-xl font-bold text-white bg-purple-600 p-4 mb-6">
                FINAL SIGN-OFF
              </h2>
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-gray-300 pb-4">
                  <span className="font-bold">Signature of Compliance Officer:</span>
                  <span className="border-b-2 border-gray-400 w-64 text-center">____________________</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-300 pb-4">
                  <span className="font-bold">Signature of Senior Management:</span>
                  <span className="border-b-2 border-gray-400 w-64 text-center">____________________</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-300 pb-4">
                  <span className="font-bold">Date of Signature:</span>
                  <span className="border-b-2 border-gray-400 w-64 text-center">____________________</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-8 pt-6 border-t-2 border-gray-300">
              <p className="text-xs text-gray-500 font-bold mb-2">
                © 2025 ADS Management Tax Consultancy LLC. All rights reserved.
              </p>
              <p className="text-xs text-gray-400 mb-1">
                Professional Compliance Solutions | UAE AML/CFT Regulations | FATF Standards
              </p>
              <p className="text-xs text-gray-400">
                This document contains confidential information and is intended solely for authorized personnel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CRAReportViewer;