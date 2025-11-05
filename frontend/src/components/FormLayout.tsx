import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Save, FileText, Download, Printer } from 'lucide-react';

interface FormLayoutProps {
  title: string;
  subtitle: string;
  backTo: string;
  children: ReactNode;
  currentSection: number;
  totalSections: number;
  onSave?: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  canProceed?: boolean;
  showExportOptions?: boolean;
  onExportPDF?: () => void;
  onExportImage?: () => void;
  onPrint?: () => void;
  isSubmitting?: boolean;
}

const FormLayout: React.FC<FormLayoutProps> = ({
  title,
  subtitle,
  backTo,
  children,
  currentSection,
  totalSections,
  onSave,
  onNext,
  onPrevious,
  canProceed = true,
  showExportOptions = false,
  onExportPDF,
  onExportImage,
  onPrint,
  isSubmitting = false
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to={backTo} className="flex items-center text-blue-600 hover:text-blue-700">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{title}</h1>
                <p className="text-sm text-gray-600">{subtitle}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Section {currentSection} of {totalSections}
              </div>
              {showExportOptions && (
                <>
                  <button
                    onClick={onPrint}
                    className="flex items-center px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </button>
                  <button
                    onClick={onExportImage}
                    className="flex items-center px-3 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    PNG
                  </button>
                  <button
                    onClick={onExportPDF}
                    className="flex items-center px-3 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    PDF
                  </button>
                </>
              )}
              {onSave && (
                <button
                  onClick={onSave}
                  className="flex items-center px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-2 bg-gray-200 rounded-full">
            <div 
              className="h-2 bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${(currentSection / totalSections) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {children}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <button
            type="button"
            onClick={onPrevious}
            disabled={currentSection === 1}
            className="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <div className="text-sm text-gray-500">
            {currentSection} / {totalSections}
          </div>

          <button
            type="button"
            onClick={onNext}
            disabled={!canProceed || isSubmitting}
            className={`flex items-center px-6 py-3 rounded-lg transition-colors font-medium ${
              !canProceed || isSubmitting
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
            style={{ pointerEvents: (!canProceed || isSubmitting) ? 'none' : 'auto' }}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing...
              </>
            ) : (
              currentSection === totalSections ? 'Submit' : 'Next'
            )}
          </button>
        </div>
      </main>
    </div>
  );
};

export default FormLayout;