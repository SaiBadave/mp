import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { UploadCloud, FileText, CheckCircle, AlertTriangle, Download } from 'lucide-react';

function DataUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const trainModel = async () => {
    if (!file) {
      setStatus({ type: "error", message: "Please upload a valid CSV/Excel file first." });
      return;
    }

    setLoading(true);
    setStatus({ type: "info", message: "Training ML model and processing data..." });

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:5000/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setStatus({ type: "success", message: "Model trained successfully! Navigating to dashboard..." });
      
      // Store the result data in localStorage for other components to access
      localStorage.setItem("modelResult", JSON.stringify(response.data));
      
      // Redirect to Demand Analysis or Dashboard after 1.5s
      setTimeout(() => {
        navigate("/dash/demand");
      }, 1500);

    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.error || "Failed to reach the backend server.";
      setStatus({ type: "error", message: errMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 w-full max-w-6xl mx-auto font-sans">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 border-b pb-2">Dataset Upload & Model Training</h2>
        <p className="text-gray-500 mt-2">Upload your population and center data to generate optimization insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column - Form */}
        <div className="space-y-6">
          <div 
            className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-blue-400 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors cursor-pointer"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById("file-input").click()}
          >
            <UploadCloud className="w-16 h-16 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold text-blue-900">Drag & Drop your dataset</h3>
            <p className="text-sm text-blue-700 mt-1">or click to browse (.csv, .xlsx)</p>
            <input 
              type="file" 
              id="file-input" 
              accept=".csv, .xlsx" 
              className="hidden" 
              onChange={handleFileChange}
            />
          </div>

          {file && (
            <div className="flex items-center p-4 bg-white shadow-sm border border-gray-200 rounded-lg">
              <FileText className="w-8 h-8 text-green-500 mr-3" />
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
              </div>
              <button 
                onClick={() => setFile(null)} 
                className="text-red-500 hover:text-red-700 font-medium text-sm ml-2"
              >
                Remove
              </button>
            </div>
          )}

          {status.message && (
            <div className={`p-4 rounded-lg flex items-center ${
              status.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' :
              status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' :
              'bg-blue-50 text-blue-700 border border-blue-200'
            }`}>
              {status.type === 'error' && <AlertTriangle className="w-5 h-5 mr-2" />}
              {status.type === 'success' && <CheckCircle className="w-5 h-5 mr-2" />}
              <span className="text-sm font-medium">{status.message}</span>
            </div>
          )}

          <div className="flex space-x-4">
            <button
              onClick={trainModel}
              disabled={loading || !file}
              className={`flex-1 flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white 
                ${loading || !file ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-md transition-all'}`}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing & Training ML Model...
                </span>
              ) : "Train Model"}
            </button>
          </div>
        </div>

        {/* Right Column - Instructions */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">How it works</h3>
          <ol className="space-y-4 mb-8">
            <li className="flex">
              <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mr-3">1</span>
              <div>
                <p className="font-semibold text-gray-900">Upload Dataset</p>
                <p className="text-sm text-gray-500">Provide CSV/Excel containing population & centers</p>
              </div>
            </li>
            <li className="flex">
              <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mr-3">2</span>
              <div>
                <p className="font-semibold text-gray-900">Model Processing</p>
                <p className="text-sm text-gray-500">Our machine learning heuristic calculates demand intensity</p>
              </div>
            </li>
            <li className="flex">
              <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mr-3">3</span>
              <div>
                <p className="font-semibold text-gray-900">View Insights</p>
                <p className="text-sm text-gray-500">Get optimization recommendations and heatmaps</p>
              </div>
            </li>
          </ol>

          <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-2">Dataset Template</h4>
            <p className="text-xs text-gray-600 mb-4">Ensure your dataset has columns like Area, Population, Requests, and Existing Centers.</p>
            <a 
              href="/dataset_template.csv" 
              download 
              className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Template CSV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DataUpload;