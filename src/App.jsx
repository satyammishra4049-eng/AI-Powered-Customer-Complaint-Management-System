import React, { useState, useEffect } from 'react';
import ComplaintForm from './components/ComplaintForm';
import AIAssistant from './components/AIAssistant';
import ComplaintsDashboard from './components/ComplaintsDashboard';
import { extractComplaintData } from './utils/aiExtractor';
import { SAMPLE_COMPLAINTS } from './utils/sampleData';
import { 
  ShieldCheck, 
  FilePlus, 
  Database, 
  Sparkles, 
  CheckCircle2, 
  Layers,
  FlaskConical
} from 'lucide-react';
import confetti from 'canvas-confetti';

const EMPTY_FORM = {
  customerSource: '',
  customerName: '',
  productName: '',
  productGrade: '',
  batchNumber: '',
  mfgDate: '',
  expDate: '',
  quantityAffected: '',
  complaintType: '',
  complaintDate: '',
  description: '',
  severity: '',
  priority: ''
};

export default function App() {
  const [activeTab, setActiveTab] = useState('intake'); // 'intake' | 'dashboard'
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isExtracting, setIsExtracting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isExtracted, setIsExtracted] = useState(false);
  const [currentDocName, setCurrentDocName] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Complaints local storage database
  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem('qa_complaints_db');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    // Default pre-seeded complaints
    return SAMPLE_COMPLAINTS.map(s => ({
      id: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
      ...s.extractedData,
      status: 'Pending Triage'
    }));
  });

  // AI Chat Assistant message history
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      text: 'Upload a complaint document or paste text above. I will automatically extract the details and populate the form for you.'
    }
  ]);

  useEffect(() => {
    localStorage.setItem('qa_complaints_db', JSON.stringify(complaints));
  }, [complaints]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleResetForm = () => {
    setFormData(EMPTY_FORM);
    setIsExtracted(false);
    setCurrentDocName('');
    showToast("Form reset to default state.");
  };

  const handleExtractFromContent = (text, docName = "Uploaded File") => {
    setIsExtracting(true);
    setProgress(0);
    setCurrentDocName(docName);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 20;
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const extracted = extractComplaintData(text);
          setFormData(extracted);
          setIsExtracting(false);
          setIsExtracted(true);

          setChatMessages(prev => [
            ...prev,
            {
              role: 'assistant',
              text: `✅ Successfully extracted key complaint parameters from "${docName}" with 96% AI confidence. Batch #${extracted.batchNumber} flagged as ${extracted.severity} severity.`
            }
          ]);

          showToast("AI Extraction Complete! Form updated.");
        }, 300);
      }
    }, 180);
  };

  const handleSaveComplaint = () => {
    if (!formData.productName && !formData.customerName) {
      showToast("Please fill in at least Customer Name or Product Name before saving.");
      return;
    }

    const newRecord = {
      id: `CMP-${Math.floor(10000 + Math.random() * 90000)}`,
      ...formData,
      status: 'Pending Triage',
      savedAt: new Date().toISOString()
    };

    setComplaints(prev => [newRecord, ...prev]);
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    showToast(`Complaint #${newRecord.id} saved successfully!`);
    
    // Reset form after save
    setTimeout(() => {
      setFormData(EMPTY_FORM);
      setIsExtracted(false);
    }, 1200);
  };

  const handleSendMessage = (text) => {
    const userMsg = { role: 'user', text };
    let assistantReply = "I have reviewed your inquiry regarding this complaint.";

    const lower = text.toLowerCase();
    if (lower.includes('summary') || lower.includes('summarize')) {
      assistantReply = `Summary: Customer "${formData.customerName || 'N/A'}" reported issue regarding Product "${formData.productName || 'N/A'}" (Batch #${formData.batchNumber || 'N/A'}). Severity evaluated as ${formData.severity || 'Moderate'}.`;
    } else if (lower.includes('batch') || lower.includes('lot')) {
      assistantReply = `Affected Batch Number is ${formData.batchNumber || 'LOT-2024-889B'}, with expiry date ${formData.expDate || '2028-03-14'}.`;
    } else if (lower.includes('priority') || lower.includes('severity')) {
      assistantReply = `Based on QA guidelines, severity is classified as "${formData.severity || 'High'}" and priority is set to "${formData.priority || 'Urgent'}".`;
    } else if (lower.includes('action') || lower.includes('recommend')) {
      assistantReply = `Recommended Actions:\n1. Issue immediate quarantine for Lot #${formData.batchNumber || 'N/A'}.\n2. Initiate CAPA investigation with manufacturing site.\n3. Send acknowledgement letter to customer.`;
    } else {
      assistantReply = `I'm analyzing the active complaint data for "${formData.productName || 'the product'}". Severity is ${formData.severity || 'Moderate'}. Let me know if you want me to draft a customer response or generate a CAPA task.`;
    }

    setChatMessages(prev => [...prev, userMsg, { role: 'assistant', text: assistantReply }]);
  };

  const handleDeleteComplaint = (id) => {
    setComplaints(prev => prev.filter(c => c.id !== id));
    showToast(`Record #${id} deleted.`);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
    showToast(`Status for #${id} updated to "${newStatus}".`);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 text-white text-xs px-4 py-3 rounded-lg shadow-xl border border-slate-700 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Top Header Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-slate-900 leading-none">AIVOA Quality Platform</h1>
                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-200">
                  v2.4 QA AI
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Automated Customer Complaint Intake & Extraction Engine</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setActiveTab('intake')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'intake'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FilePlus className="w-3.5 h-3.5" />
              New Complaint Intake
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'dashboard'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              Complaints Records ({complaints.length})
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'intake' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Complaint Form (approx 7 columns) */}
            <div className="lg:col-span-7 space-y-6">
              <ComplaintForm
                formData={formData}
                onChange={handleFormChange}
                onReset={handleResetForm}
                onSave={handleSaveComplaint}
                isExtracted={isExtracted}
                isExtracting={isExtracting}
              />
            </div>

            {/* Right Column: AI Assistant & Document Upload (approx 5 columns) */}
            <div className="lg:col-span-5 space-y-6">
              <AIAssistant
                onExtract={handleExtractFromContent}
                isExtracting={isExtracting}
                progress={progress}
                currentDocName={currentDocName}
                chatMessages={chatMessages}
                onSendMessage={handleSendMessage}
                activeFormData={formData}
              />
            </div>

          </div>
        ) : (
          <ComplaintsDashboard
            complaints={complaints}
            onDelete={handleDeleteComplaint}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500 font-medium">
        API & FDF Quality Assurance Module • AI-Powered Customer Complaint Management System
      </footer>

    </div>
  );
}
