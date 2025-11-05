// Utility functions for file handling and preview generation

export const isFile = (obj: any): obj is File => {
  return obj && 
         typeof obj === 'object' &&
         typeof obj.name === 'string' &&
         typeof obj.size === 'number' &&
         typeof obj.type === 'string' &&
         typeof obj.lastModified === 'number' &&
         (obj.constructor?.name === 'File' || obj instanceof File);
};

export const getFilePreviewUrl = (file: File): string => {
  return URL.createObjectURL(file);
};

export const isImageFile = (file: File): boolean => {
  return file.type?.startsWith('image/') || false;
};

export const isPdfFile = (file: File): boolean => {
  return file.type === 'application/pdf';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const getFileIcon = (file: File): string => {
  if (isImageFile(file)) return '🖼️';
  if (isPdfFile(file)) return '📄';
  if (file.type?.includes('word')) return '📝';
  if (file.type?.includes('excel') || file.type?.includes('spreadsheet')) return '📊';
  if (file.type?.includes('zip') || file.type?.includes('rar')) return '🗜️';
  return '📎';
};

export const downloadFile = (file: File, customName?: string): void => {
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = customName || file.name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const openFileInNewTab = (file: File): void => {
  const url = URL.createObjectURL(file);
  const newWindow = window.open(url, '_blank');
  
  // Clean up URL after a delay to allow the file to load
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
};

export const extractFilesFromFormData = (data: any): File[] => {
  const files: File[] = [];
  
  const extractFromValue = (value: any) => {
    if (isFile(value)) {
      files.push(value);
    } else if (Array.isArray(value)) {
      value.forEach(item => {
        if (isFile(item)) {
          files.push(item);
        } else if (typeof item === 'object' && item !== null) {
          extractFromValue(item);
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      Object.values(value).forEach(subValue => {
        extractFromValue(subValue);
      });
    }
  };
  
  Object.values(data).forEach(value => {
    extractFromValue(value);
  });
  
  return files;
};

export const getFileCountFromFormData = (data: any): number => {
  return extractFilesFromFormData(data).length;
};

// Convert File to base64 string for database storage
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

// Convert base64 string back to File object
export const base64ToFile = (base64: string, filename: string): File => {
  const arr = base64.split(',');
  const mime = arr[0].match(/:(.*?);/)?.[1] || '';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};

// Convert all File objects in form data to base64 strings
export const convertFilesToBase64 = async (data: any): Promise<any> => {
  const convertValue = async (value: any): Promise<any> => {
    if (isFile(value)) {
      const base64 = await fileToBase64(value);
      return {
        __fileData: true,
        name: value.name,
        size: value.size,
        type: value.type,
        lastModified: value.lastModified,
        base64: base64
      };
    } else if (Array.isArray(value)) {
      return Promise.all(value.map(item => convertValue(item)));
    } else if (typeof value === 'object' && value !== null) {
      const converted: any = {};
      for (const [key, val] of Object.entries(value)) {
        converted[key] = await convertValue(val);
      }
      return converted;
    }
    return value;
  };

  const converted: any = {};
  for (const [key, value] of Object.entries(data)) {
    converted[key] = await convertValue(value);
  }
  return converted;
};

// Convert base64 file data back to File objects
export const convertBase64ToFiles = (data: any): any => {
  const convertValue = (value: any): any => {
    if (typeof value === 'object' && value !== null && value.__fileData) {
      return base64ToFile(value.base64, value.name);
    } else if (Array.isArray(value)) {
      return value.map(item => convertValue(item));
    } else if (typeof value === 'object' && value !== null) {
      const converted: any = {};
      for (const [key, val] of Object.entries(value)) {
        converted[key] = convertValue(val);
      }
      return converted;
    }
    return value;
  };
  const converted: any = {};
  for (const [key, value] of Object.entries(data)) {
    converted[key] = convertValue(value);
  }
  return converted;
};

export const generateFileManifest = (data: any): { [key: string]: File[] } => {
  const manifest: { [key: string]: File[] } = {};
  
  const processValue = (key: string, value: any) => {
    if (isFile(value)) {
      if (!manifest[key]) manifest[key] = [];
      manifest[key].push(value);
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (isFile(item)) {
          const arrayKey = `${key}[${index}]`;
          if (!manifest[arrayKey]) manifest[arrayKey] = [];
          manifest[arrayKey].push(item);
        } else if (typeof item === 'object' && item !== null) {
          Object.entries(item).forEach(([subKey, subValue]) => {
            if (isFile(subValue)) {
              const nestedKey = `${key}[${index}].${subKey}`;
              if (!manifest[nestedKey]) manifest[nestedKey] = [];
              manifest[nestedKey].push(subValue);
            }
          });
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      Object.entries(value).forEach(([subKey, subValue]) => {
        if (isFile(subValue)) {
          const nestedKey = `${key}.${subKey}`;
          if (!manifest[nestedKey]) manifest[nestedKey] = [];
          manifest[nestedKey].push(subValue);
        }
      });
    }
  };
  
  Object.entries(data).forEach(([key, value]) => {
    processValue(key, value);
  });
  
  return manifest;
};