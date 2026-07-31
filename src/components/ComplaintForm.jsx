import React from 'react';
import { RotateCcw, Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ComplaintForm({
  formData,
  onChange,
  onReset,
  onSave,
  isExtracted,
  isExtracting
}) {
  const isAwaiting = (val) => !val || val === 'Awaiting AI extraction...';

  const getInputStyle = (val) => {
    if (isExtracting) {
      return "bg-slate-50 text-slate-400 border-dashed border-slate-300 animate-pulse";
    }
    if (isAwaiting(val)) {
      return "bg-slate-50 text-slate-400 border-slate-200 placeholder:italic placeholder:text-slate-400";
    }
    return "bg-white text-slate-900 border-slate-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium";
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden p-6">
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Log Customer Complaint</h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">API & FDF Quality Assurance Module</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5 animate-pulse"></span>
            Pending Triage
          </span>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSave(); }} className="space-y-6">
        
        {/* 1. ORIGIN & CUSTOMER DETAILS */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <span>1. ORIGIN & CUSTOMER DETAILS</span>
            </h3>
            {isExtracted && (
              <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-medium border border-emerald-200">
                AI Extracted
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Complaint Source</label>
              <select
                name="customerSource"
                value={formData.customerSource || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.customerSource)}`}
              >
                <option value="" disabled>Awaiting AI extraction...</option>
                <option value="Direct Quality Email">Direct Quality Email</option>
                <option value="Customer Portal">Customer Portal</option>
                <option value="Regulatory Notice">Regulatory Notice</option>
                <option value="Hotline Intake">Hotline Intake</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Customer Name</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName || ''}
                placeholder="Awaiting AI extraction..."
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.customerName)}`}
              />
            </div>
          </div>
        </div>

        {/* 2. PRODUCT & BATCH IDENTIFICATION */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            2. PRODUCT & BATCH IDENTIFICATION
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Product Name</label>
              <input
                type="text"
                name="productName"
                value={formData.productName || ''}
                placeholder="Awaiting AI extraction..."
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.productName)}`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Product Strength/Grade</label>
              <input
                type="text"
                name="productGrade"
                value={formData.productGrade || ''}
                placeholder="Awaiting AI extraction..."
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.productGrade)}`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Batch/Lot Number</label>
              <input
                type="text"
                name="batchNumber"
                value={formData.batchNumber || ''}
                placeholder="Awaiting AI extraction..."
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.batchNumber)}`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Manufacturing Date</label>
              <input
                type="date"
                name="mfgDate"
                value={formData.mfgDate || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.mfgDate)}`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Expiry Date</label>
              <input
                type="date"
                name="expDate"
                value={formData.expDate || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.expDate)}`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Quantity Affected</label>
              <div className="relative">
                <input
                  type="text"
                  name="quantityAffected"
                  value={formData.quantityAffected || ''}
                  placeholder="Awaiting AI extraction..."
                  onChange={onChange}
                  className={`w-full pl-3 pr-10 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.quantityAffected)}`}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                  kg
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. COMPLAINT DETAILS */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            3. COMPLAINT DETAILS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Complaint Type</label>
              <select
                name="complaintType"
                value={formData.complaintType || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.complaintType)}`}
              >
                <option value="" disabled>Awaiting AI extraction...</option>
                <option value="Quality Defect">Quality Defect</option>
                <option value="Packaging Defect">Packaging Defect</option>
                <option value="Contamination">Contamination</option>
                <option value="Labeling Discrepancy">Labeling Discrepancy</option>
                <option value="Efficacy Loss">Efficacy Loss</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Complaint Date</label>
              <input
                type="date"
                name="complaintDate"
                value={formData.complaintDate || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.complaintDate)}`}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Complaint Description</label>
            <textarea
              name="description"
              rows={4}
              value={formData.description || ''}
              placeholder="Awaiting AI extraction..."
              onChange={onChange}
              className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.description)}`}
            />
          </div>
        </div>

        {/* 4. INITIAL ASSESSMENT & PRIORITY */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            4. INITIAL ASSESSMENT & PRIORITY
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Initial Severity</label>
              <select
                name="severity"
                value={formData.severity || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.severity)}`}
              >
                <option value="" disabled>Awaiting AI extraction...</option>
                <option value="Minor">Minor</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
              <select
                name="priority"
                value={formData.priority || ''}
                onChange={onChange}
                className={`w-full px-3 py-2 text-sm rounded-lg border transition-colors ${getInputStyle(formData.priority)}`}
              >
                <option value="" disabled>Awaiting AI extraction...</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>
        </div>

        {/* Form Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onReset}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4 text-slate-500" />
            Reset Form
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Complaint
          </button>
        </div>

      </form>
    </div>
  );
}
