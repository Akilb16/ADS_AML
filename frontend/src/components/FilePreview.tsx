import React from 'react';
import { FileText, Download, Eye, X } from 'lucide-react';

interface FilePreviewProps {
  file: File;
  label: string;
  onDownload?: () => void;
  onRemove?: () => void;
  showRemove?: boolean;
  compact?: boolean;
}

const FilePreview: React.FC<FilePreviewProps> = ({ 
  file, 
  label, 
  onDownload, 
  onRemove, 
  showRemove = false,
  compact = false 
}) => {
  const isImage = file.type?.startsWith('image/');
  const fileUrl = URL.createObjectURL(file);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onDownload?.();
  };

  const handleView = () => {
    if (isImage) {
      window.open(fileUrl, '_blank');
    } else {
      handleDownload();
    }
  };

  React.useEffect(() => {
    return () => URL.revokeObjectURL(fileUrl);
  }, [fileUrl]);

  if (compact) {
    return (
      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
        {isImage ? (
          <img 
            src={fileUrl} 
            alt={label}
            className="w-12 h-12 object-cover rounded-lg border border-gray-300"
          />
        ) : (
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="h-6 w-6 text-blue-600" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
          <p className="text-xs text-gray-500">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleView}
            className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded transition-colors"
            title={isImage ? "View Image" : "Download File"}
          >
            {isImage ? <Eye className="h-4 w-4" /> : <Download className="h-4 w-4" />}
          </button>
          {showRemove && (
            <button
              onClick={onRemove}
              className="p-1 text-red-600 hover:text-red-800 hover:bg-red-100 rounded transition-colors"
              title="Remove File"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="border-2 border-gray-200 rounded-lg p-6 bg-white hover:border-gray-300 transition-colors">
      <div className="flex items-start space-x-4">
        {isImage ? (
          <div className="flex-shrink-0">
            <img 
              src={fileUrl} 
              alt={label}
              className="w-24 h-24 object-cover rounded-lg border-2 border-gray-300 cursor-pointer hover:border-blue-400 transition-colors"
              onClick={handleView}
            />
          </div>
        ) : (
          <div className="flex-shrink-0 w-24 h-24 bg-blue-100 rounded-lg flex items-center justify-center border-2 border-blue-300">
            <FileText className="h-12 w-12 text-blue-600" />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-semibold text-gray-900 mb-2">{label}</h4>
          <p className="text-sm font-medium text-gray-700 mb-1">{file.name}</p>
          <p className="text-sm text-gray-600 mb-1">
            Size: {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>
          <p className="text-sm text-gray-600 mb-4">
            Type: {file.type || 'Unknown type'}
          </p>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleView}
              className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              {isImage ? (
                <>
                  <Eye className="h-4 w-4 mr-2" />
                  View Image
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </>
              )}
            </button>
            
            <button
              onClick={handleDownload}
              className="inline-flex items-center px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </button>
            
            {showRemove && (
              <button
                onClick={onRemove}
                className="inline-flex items-center px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
              >
                <X className="h-4 w-4 mr-2" />
                Remove
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilePreview;