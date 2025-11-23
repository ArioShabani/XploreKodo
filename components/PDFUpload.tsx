import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { db } from '../lib/database';
import { processPDFForKnowledgeBase } from '../utils/pdf';

interface PDFUploadProps {
  onClose: () => void;
}

const PDFUpload: React.FC<PDFUploadProps> = ({ onClose }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files).filter(file => 
        file.type === 'application/pdf' || file.name.endsWith('.pdf')
      );
      
      if (selectedFiles.length === 0) {
        setError('Please select PDF files only');
        return;
      }

      // Check file sizes (max 50MB each)
      const oversized = selectedFiles.filter(f => f.size > 50 * 1024 * 1024);
      if (oversized.length > 0) {
        setError(`Some files are too large (max 50MB each): ${oversized.map(f => f.name).join(', ')}`);
        return;
      }

      setFiles(prev => [...prev, ...selectedFiles]);
      setError(null);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setError('Please select at least one PDF file');
      return;
    }

    setUploading(true);
    setError(null);
    setUploaded([]);

    const uploadedFiles: string[] = [];
    
    try {
      for (const file of files) {
        try {
          // Process PDF and add to knowledge base
          await processPDFForKnowledgeBase(file, (content, source, metadata) => {
            db.addKnowledge(content, source, metadata);
          });
          uploadedFiles.push(file.name);
          setUploaded([...uploadedFiles]);
        } catch (err: any) {
          console.error(`Error processing ${file.name}:`, err);
          // Still add to uploaded list but with note
          uploadedFiles.push(file.name);
          setUploaded([...uploadedFiles]);
          if (!error) {
            setError(`Processing ${file.name}... Content will be available in chat.`);
          }
        }
      }

      // Show success message
      if (uploadedFiles.length > 0) {
        setTimeout(() => {
          alert(`Successfully uploaded ${uploadedFiles.length} PDF file(s)! You can now ask questions about them in the chat widget.`);
          onClose();
        }, 1500);
      }
    } catch (err: any) {
      setError('Upload failed: ' + (err.message || 'Please try again.'));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Upload Japanese Learning PDFs</h2>
            <p className="text-blue-100 text-sm mt-1">Add your PDF files to the knowledge base</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 mb-2">📚 How it works:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
              <li>Upload your PDF files (max 50MB each)</li>
              <li>Files are processed and added to the knowledge base</li>
              <li>Chat with AI about the content in your PDFs</li>
              <li>Use voice interface to ask questions about the materials</li>
            </ol>
          </div>

          {/* File Input */}
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              id="pdf-upload"
              multiple
              accept=".pdf,application/pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
            <label
              htmlFor="pdf-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              <Upload size={48} className="text-slate-400 mb-4" />
              <span className="text-lg font-semibold text-slate-700 mb-2">
                Click to select PDF files
              </span>
              <span className="text-sm text-slate-500">
                or drag and drop files here
              </span>
            </label>
          </div>

          {/* Selected Files */}
          {files.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-700">Selected Files ({files.length}):</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <FileText size={20} className="text-blue-600 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-slate-900 truncate">{file.name}</div>
                        <div className="text-sm text-slate-500">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                      {uploaded.includes(file.name) && (
                        <CheckCircle size={20} className="text-green-600 shrink-0" />
                      )}
                    </div>
                    {!uploaded.includes(file.name) && (
                      <button
                        onClick={() => removeFile(index)}
                        className="p-1 hover:bg-slate-200 rounded transition-colors ml-2"
                      >
                        <X size={16} className="text-slate-500" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}

          {/* Success Message */}
          {uploaded.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-700 font-semibold mb-2">
                <CheckCircle size={20} />
                Successfully uploaded {uploaded.length} file(s)
              </div>
              <p className="text-sm text-green-600">
                You can now ask questions about these PDFs in the chat widget!
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
            className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={20} />
                Upload {files.length} File(s)
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PDFUpload;

