import React, { useState } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import Papa from 'papaparse';
import './FileUpload.css';

const FileUpload = ({ onFileUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [preview, setPreview] = useState(null);

  const validateData = (data) => {
    const errors = [];

    if (data.length === 0) {
      errors.push('File is empty');
      return { isValid: false, errors };
    }

    const headers = Object.keys(data[0]);
    const hasRequiredPincodeFields = headers.some(h => 
      h.toLowerCase().includes('pincode')
    ) && headers.some(h => 
      h.toLowerCase().includes('region')
    );

    if (!hasRequiredPincodeFields) {
      errors.push('File should contain pincode and region information');
    }

    data.forEach((row, index) => {
      if (index > 100) return;

      const pincodeField = Object.keys(row).find(k => k.toLowerCase().includes('pincode'));
      if (pincodeField && row[pincodeField]) {
        const pincode = row[pincodeField].toString();
        if (isNaN(pincode) || pincode.length !== 6) {
          if (errors.length < 5) {
            errors.push(`Row ${index + 1}: Invalid pincode format`);
          }
        }
      }
    });

    return {
      isValid: errors.length === 0,
      errors: errors.slice(0, 10)
    };
  };

  const processFile = (file) => {
    setUploading(true);
    setUploadStatus(null);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => {
        return header.toLowerCase()
          .trim()
          .replace(/\s+/g, '_')
          .replace(/[^a-z0-9_]/g, '');
      },
      transform: (value, header) => {
        if (typeof value === 'string') {
          value = value.trim();
        }

        if (header.includes('pincode') && !isNaN(value)) {
          return parseInt(value);
        }

        return value;
      },
      complete: (results) => {
        setUploading(false);

        if (results.errors.length > 0) {
          const criticalErrors = results.errors.filter(err => err.type === 'Delimiter');
          if (criticalErrors.length > 0) {
            setUploadStatus({
              type: 'error',
              message: 'File parsing failed',
              details: criticalErrors.map(err => err.message)
            });
            return;
          }
        }

        const validation = validateData(results.data);

        if (!validation.isValid) {
          setUploadStatus({
            type: 'error',
            message: 'Data validation failed',
            details: validation.errors
          });
          return;
        }

        const previewData = results.data.slice(0, 5).map(row => {
          const cleanRow = {};
          Object.keys(row).forEach(key => {
            if (row[key] !== null && row[key] !== undefined && row[key] !== '') {
              cleanRow[key] = row[key];
            }
          });
          return cleanRow;
        });

        setPreview(previewData);
        setUploadStatus({
          type: 'success',
          message: `Successfully processed ${results.data.length} records`,
          details: []
        });

        onFileUpload(results.data);
      },
      error: (error) => {
        setUploading(false);
        setUploadStatus({
          type: 'error',
          message: 'Failed to parse file',
          details: [error.message]
        });
      }
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      if (file.type === 'text/csv' || file.name.endsWith('.csv') || 
          file.type.includes('spreadsheet') || file.name.endsWith('.xlsx')) {
        processFile(file);
      } else {
        setUploadStatus({
          type: 'error',
          message: 'Please upload a CSV or Excel file',
          details: []
        });
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-upload-area ${dragActive ? 'drag-active' : ''} ${uploading ? 'uploading' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="upload-content">
          {uploading ? (
            <div className="uploading-state">
              <div className="loading-spinner"></div>
              <p>Processing file...</p>
            </div>
          ) : (
            <>
              <Upload size={48} className="upload-icon" />
              <h3>Upload Pincode Data File</h3>
              <p>Drag and drop your CSV or Excel file here, or click to browse</p>
              <label htmlFor="file-input" className="upload-button">
                <FileText size={16} />
                Choose File
              </label>
              <input
                id="file-input"
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </>
          )}
        </div>
      </div>

      {uploadStatus && (
        <div className={`upload-status ${uploadStatus.type}`}>
          <div className="status-header">
            {uploadStatus.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <span>{uploadStatus.message}</span>
          </div>
          {uploadStatus.details.length > 0 && (
            <ul className="status-details">
              {uploadStatus.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {preview && (
        <div className="data-preview">
          <h4>Data Preview (First 5 rows):</h4>
          <div className="preview-table">
            <table>
              <thead>
                <tr>
                  {preview.length > 0 && Object.keys(preview[0]).slice(0, 5).map(key => (
                    <th key={key}>{key.replace(/_/g, ' ').toUpperCase()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, index) => (
                  <tr key={index}>
                    {Object.keys(row).slice(0, 5).map(key => (
                      <td key={key}>
                        {typeof row[key] === 'string' && row[key].length > 30 
                          ? row[key].substring(0, 30) + '...' 
                          : row[key]
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
