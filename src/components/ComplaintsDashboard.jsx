import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Trash2, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  ShieldAlert, 
  X,
  FileSpreadsheet
} from 'lucide-react';

export default function ComplaintsDashboard({ complaints, onDelete, onUpdateStatus }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const filteredComplaints = complaints.filter(item => {
    const matchesSearch = 
      (item.customerName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.productName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.batchNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.id || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = filterSeverity === 'All' || item.severity === filterSeverity;
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  const exportToCSV = () => {
    if (complaints.length === 0) return;
    
    const headers = [
      "Complaint ID", "Customer Name", "Product Name", "Batch Number", 
      "Complaint Type", "Severity", "Priority", "Status", "Complaint Date"
    ];
    
    const rows = complaints.map(c => [
      c.id,
      `"${c.customerName || ''}"`,
      `"${c.productName || ''}"`,
      `"${c.batchNumber || ''}"`,
      `"${c.complaintType || ''}"`,
      c.severity || 'Moderate',
      c.priority || 'Medium',
      c.status || 'Pending Triage',
      c.complaintDate || ''
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Complaints_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'Critical':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700 border border-rose-200">Critical</span>;
      case 'High':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200">High</span>;
      case 'Moderate':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">Moderate</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">Minor</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">Resolved</span>;
      case 'Under Investigation':
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">Under Investigation</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">Pending Triage</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Complaints</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{complaints.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-amber-200 bg-amber-50/20 shadow-2xs">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wider">Pending Triage</p>
          <p className="text-2xl font-bold text-amber-900 mt-1">
            {complaints.filter(c => c.status === 'Pending Triage' || !c.status).length}
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-rose-200 bg-rose-50/20 shadow-2xs">
          <p className="text-xs font-semibold text-rose-700 uppercase tracking-wider">Critical / High Risk</p>
          <p className="text-2xl font-bold text-rose-900 mt-1">
            {complaints.filter(c => c.severity === 'Critical' || c.severity === 'High').length}
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-emerald-200 bg-emerald-50/20 shadow-2xs">
          <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Resolved Cases</p>
          <p className="text-2xl font-bold text-emerald-900 mt-1">
            {complaints.filter(c => c.status === 'Resolved').length}
          </p>
        </div>
      </div>

      {/* Filter and Controls Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer, product, batch..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700"
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
              <option value="Minor">Minor</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white font-medium text-slate-700"
            >
              <option value="All">All Statuses</option>
              <option value="Pending Triage">Pending Triage</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <button
            onClick={exportToCSV}
            className="px-3.5 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold hover:bg-slate-900 transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredComplaints.length === 0 ? (
          <div className="p-12 text-center">
            <ShieldAlert className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-700">No complaints found</h3>
            <p className="text-xs text-slate-500 mt-1">Try logging a new complaint or adjusting your search filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">ID / Customer</th>
                  <th className="py-3 px-4">Product & Batch</th>
                  <th className="py-3 px-4">Complaint Type</th>
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-800 font-medium">
                {filteredComplaints.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{item.id}</div>
                      <div className="text-slate-500 text-[11px]">{item.customerName || 'N/A'}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-800">{item.productName || 'N/A'}</div>
                      <div className="text-slate-500 text-[11px] font-mono">Lot: {item.batchNumber || 'N/A'}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px]">
                        {item.complaintType || 'Quality Issue'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">{getSeverityBadge(item.severity)}</td>
                    <td className="py-3.5 px-4">
                      <select
                        value={item.status || 'Pending Triage'}
                        onChange={(e) => onUpdateStatus(item.id, e.target.value)}
                        className="text-xs bg-transparent border-b border-dashed border-slate-300 focus:outline-none cursor-pointer font-semibold"
                      >
                        <option value="Pending Triage">Pending Triage</option>
                        <option value="Under Investigation">Under Investigation</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedComplaint(item)}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="View Full Report"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(item.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details View Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedComplaint(null)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="border-b border-slate-100 pb-3">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Official QA Complaint File #{selectedComplaint.id}
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">{selectedComplaint.productName}</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-500 block">Customer Name</span>
                <span className="font-semibold text-slate-900">{selectedComplaint.customerName}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Complaint Source</span>
                <span className="font-semibold text-slate-900">{selectedComplaint.customerSource}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Batch / Lot</span>
                <span className="font-mono font-semibold text-slate-900">{selectedComplaint.batchNumber}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Quantity Affected</span>
                <span className="font-semibold text-slate-900">{selectedComplaint.quantityAffected} kg</span>
              </div>
              <div>
                <span className="text-slate-500 block">Mfg / Exp Date</span>
                <span className="font-semibold text-slate-900">{selectedComplaint.mfgDate} to {selectedComplaint.expDate}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Severity & Priority</span>
                <div className="flex gap-2 mt-0.5">
                  {getSeverityBadge(selectedComplaint.severity)}
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">{selectedComplaint.priority}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-500 block mb-1">Detailed Description</span>
              <p className="text-xs bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-800 leading-relaxed font-medium">
                {selectedComplaint.description}
              </p>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                onClick={() => setSelectedComplaint(null)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700"
              >
                Close File
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
